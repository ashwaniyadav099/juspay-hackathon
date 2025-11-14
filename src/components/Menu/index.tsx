/**
 * Main Menu component - Orchestrates the nested sliding menu experience.
 * Combines MenuContainer, MenuLevel, and navigation logic with animations.
 */

import React, { useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import type { MenuProps, MenuNode } from './types';
import { MenuContainer } from './MenuContainer';
import { MenuLevel } from './MenuLevel';
import { useMenuHistory } from './hooks/useMenuHistory';

/**
 * Nested sliding menu component with full keyboard accessibility and smooth animations.
 * 
 * @example
 * ```tsx
 * <Menu
 *   menuData={SAMPLE_MENU}
 *   isOpen={isOpen}
 *   onClose={() => setIsOpen(false)}
 *   onSelect={(item) => console.log('Selected:', item)}
 * />
 * ```
 */
export const Menu: React.FC<MenuProps> = ({
  menuData,
  isOpen,
  onClose,
  onSelect,
  initialId,
  className = '',
  renderItem,
}) => {
  const returnFocusRef = React.useRef<HTMLElement>(
    (typeof document !== 'undefined' ? document.activeElement : null) as HTMLElement
  );

  const {
    currentNodes,
    currentTitle,
    direction,
    canGoBack,
    push,
    pop,
    reset,
  } = useMenuHistory(menuData, initialId);

  /**
   * Handle navigation into a submenu.
   */
  const handleNavigate = useCallback(
    (node: MenuNode) => {
      if (node.children && node.children.length > 0) {
        push(node);
      }
    },
    [push]
  );

  /**
   * Handle selection of a leaf item.
   */
  const handleSelect = useCallback(
    (node: MenuNode) => {
      // Only select if it's a leaf node (has href and no children)
      if (node.href && (!node.children || node.children.length === 0)) {
        onSelect?.(node);
        onClose();
      }
    },
    [onSelect, onClose]
  );

  /**
   * Handle back navigation.
   */
  const handleBack = useCallback(() => {
    pop();
  }, [pop]);

  /**
   * Handle menu close and reset state.
   */
  const handleClose = useCallback(() => {
    onClose();
    // Reset to root after close animation completes
    setTimeout(() => {
      reset();
    }, 300);
  }, [onClose, reset]);

  return (
    <MenuContainer
      isOpen={isOpen}
      onClose={handleClose}
      returnFocusRef={returnFocusRef}
    >
      <div className={`relative overflow-hidden ${className}`}>
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <MenuLevel
            key={currentTitle}
            nodes={currentNodes}
            onNavigate={handleNavigate}
            onSelect={handleSelect}
            direction={direction}
            title={currentTitle}
            showBack={canGoBack}
            onBack={handleBack}
            renderItem={renderItem}
          />
        </AnimatePresence>
      </div>
    </MenuContainer>
  );
};

export default Menu;

// Re-export types for convenience
export type { MenuNode, MenuProps } from './types';

