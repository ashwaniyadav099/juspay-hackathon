/**
 * MenuLevel component - Renders a single level of the menu with navigation header.
 * Handles keyboard navigation (arrow keys, home/end) between menu items.
 */

import React, { useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { FiArrowLeft } from 'react-icons/fi';
import type { MenuLevelProps } from './types';
import { MenuItem } from './MenuItem';
import { prefersReducedMotion } from './utils';

/**
 * Animation variants for sliding menu levels.
 */
const variants = {
  enter: (direction: number) => ({
    x: direction > 0 ? '100%' : '-100%',
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? '-100%' : '100%',
    opacity: 0,
  }),
};

/**
 * Renders a single menu level with header, items, and keyboard navigation.
 */
export const MenuLevel: React.FC<MenuLevelProps> = ({
  nodes,
  onNavigate,
  onSelect,
  direction,
  title,
  showBack,
  onBack,
  renderItem,
}) => {
  const listRef = useRef<HTMLDivElement>(null);
  const reducedMotion = prefersReducedMotion();

  /**
   * Handle keyboard navigation within the menu level.
   */
  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent) => {
      if (!listRef.current) return;

      const menuItems = Array.from(
        listRef.current.querySelectorAll<HTMLButtonElement>(
          '[role="menuitem"]:not([disabled])'
        )
      );

      if (menuItems.length === 0) return;

      const currentIndex = menuItems.findIndex(
        (item) => item === document.activeElement
      );

      let nextIndex = currentIndex;

      switch (event.key) {
        case 'ArrowDown':
          event.preventDefault();
          nextIndex = currentIndex < menuItems.length - 1 ? currentIndex + 1 : 0;
          menuItems[nextIndex]?.focus();
          break;

        case 'ArrowUp':
          event.preventDefault();
          nextIndex =
            currentIndex > 0 ? currentIndex - 1 : menuItems.length - 1;
          menuItems[nextIndex]?.focus();
          break;

        case 'Home':
          event.preventDefault();
          menuItems[0]?.focus();
          break;

        case 'End':
          event.preventDefault();
          menuItems[menuItems.length - 1]?.focus();
          break;

        case 'ArrowLeft':
          if (showBack) {
            event.preventDefault();
            onBack();
          }
          break;

        case 'ArrowRight':
          if (currentIndex >= 0) {
            const currentNode = nodes[currentIndex];
            if (currentNode?.children && currentNode.children.length > 0) {
              event.preventDefault();
              onNavigate(currentNode);
            }
          }
          break;

        default:
          break;
      }
    },
    [nodes, onNavigate, onBack, showBack]
  );

  /**
   * Handle item click - navigate to submenu or select leaf item.
   */
  const handleItemClick = useCallback(
    (node: typeof nodes[0]) => {
      if (node.children && node.children.length > 0) {
        onNavigate(node);
      } else {
        onSelect(node);
      }
    },
    [onNavigate, onSelect]
  );

  return (
    <motion.div
      custom={direction}
      variants={reducedMotion ? undefined : variants}
      initial="enter"
      animate="center"
      exit="exit"
      transition={{
        x: { type: 'spring', stiffness: 300, damping: 30 },
        opacity: { duration: 0.2 },
      }}
      className="flex flex-col bg-white w-full"
      onKeyDown={handleKeyDown}
    >
      {/* Header with back button */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-200 bg-white sticky top-0 z-10">
        {showBack && (
          <button
            onClick={onBack}
            className="
              flex items-center gap-2 px-2 py-1.5 -ml-2 rounded
              text-sm font-medium text-gray-700
              hover:bg-gray-100 focus:bg-gray-100
              focus:outline-none focus:ring-2 focus:ring-blue-500
              transition-colors
            "
            aria-label="Go back to previous menu"
          >
            <FiArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back</span>
          </button>
        )}
        <h2
          className="text-lg font-semibold text-gray-900 truncate flex-1"
          id="menu-level-title"
        >
          {title}
        </h2>
      </div>

      {/* Menu items list */}
      <div
        ref={listRef}
        role="menu"
        aria-labelledby="menu-level-title"
        className="overflow-y-auto overscroll-contain"
      >
        {nodes.length === 0 ? (
          <div className="px-4 py-8 text-center text-gray-500">
            No items available
          </div>
        ) : (
          <div className="py-2">
            {nodes.map((node) => (
              <MenuItem
                key={node.id}
                node={node}
                onClick={() => handleItemClick(node)}
                renderItem={renderItem}
              />
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
};

