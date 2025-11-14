/**
 * MenuContainer component - Provides backdrop, portal, and focus trap for the menu.
 * Handles the modal overlay, responsive positioning, and drag-to-close interaction.
 */

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion';
import type { PanInfo } from 'framer-motion';
import type { MenuContainerProps } from './types';
import { useFocusManagement } from './hooks/useFocusManagement';
import { prefersReducedMotion } from './utils';

/**
 * Container component that wraps the menu with backdrop and accessibility features.
 * Implements modal dialog pattern with proper ARIA attributes, focus management,
 * and drag-to-close interaction.
 */
export const MenuContainer: React.FC<MenuContainerProps> = ({
  isOpen,
  onClose,
  children,
  returnFocusRef,
}) => {
  const reducedMotion = prefersReducedMotion();
  const [isDragging, setIsDragging] = useState(false);
  
  // Motion values for drag interaction
  const y = useMotionValue(0);
  const opacity = useTransform(y, [0, 150], [1, 0.5]);

  const { containerRef } = useFocusManagement({
    isOpen,
    onEscape: onClose,
    returnFocusRef,
  });

  /**
   * Prevent body scroll when menu is open.
   */
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = '';
      };
    }
  }, [isOpen]);

  /**
   * Handle backdrop click to close menu.
   */
  const handleBackdropClick = (event: React.MouseEvent) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  /**
   * Handle drag end - close menu if dragged down past threshold.
   */
  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    setIsDragging(false);
    
    // Close if dragged down more than 100px or velocity is high enough
    if (info.offset.y > 100 || info.velocity.y > 500) {
      onClose();
    }
  };

  /**
   * Reset y position when menu closes.
   */
  useEffect(() => {
    if (!isOpen) {
      y.set(0);
    }
  }, [isOpen, y]);

  return (
    <AnimatePresence mode="wait">
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.25 }}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={handleBackdropClick}
            aria-hidden="true"
          />

          {/* Menu panel - slides up from bottom with drag-to-close */}
          <motion.div
            ref={containerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            initial={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: '100%' }
            }
            animate={
              reducedMotion 
                ? { opacity: 1 } 
                : { opacity: 1, y: 0 }
            }
            exit={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: '100%' }
            }
            transition={{
              type: 'spring',
              damping: 30,
              stiffness: 300,
              mass: 0.8,
            }}
            drag="y"
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.5 }}
            onDragStart={() => setIsDragging(true)}
            onDragEnd={handleDragEnd}
            style={{ 
              y,
              opacity: isDragging ? opacity : 1,
            }}
            className="
              relative w-full max-w-lg
              bg-white rounded-t-2xl shadow-2xl
              flex flex-col
              max-h-[85vh]
              will-change-transform
              touch-none
            "
          >
            {/* Drag indicator */}
            <div className="flex justify-center pt-3 pb-1 cursor-grab active:cursor-grabbing">
              <div className="w-12 h-1 bg-gray-300 rounded-full" />
            </div>
            
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

