/**
 * MenuItem component - Renders a single menu item with icon and chevron indicator.
 * Handles click events and keyboard interactions for accessibility.
 */

import React, { useEffect, useState } from 'react';
import { FiChevronRight } from 'react-icons/fi';
import * as Icons from 'react-icons/fi';
import type { MenuItemProps } from './types';

/**
 * Individual menu item component with proper ARIA attributes and keyboard support.
 */
export const MenuItem = React.memo<MenuItemProps>(
  ({ node, onClick, renderItem }) => {
    const [IconComponent, setIconComponent] = useState<React.ComponentType<{ className?: string; 'aria-hidden'?: string }> | null>(
      null
    );
    const hasChildren = node.children && node.children.length > 0;
    const isDisabled = node.disabled || false;

    // Load icon dynamically
    useEffect(() => {
      if (node.icon) {
        const Icon = (Icons as any)[node.icon];
        if (Icon) {
          setIconComponent(() => Icon);
        }
      }
    }, [node.icon]);

    // Handle keyboard activation
    const handleKeyDown = (event: React.KeyboardEvent) => {
      if (isDisabled) return;

      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        onClick();
      }
    };

    // Custom rendering if provided
    if (renderItem) {
      return (
        <button
          role="menuitem"
          className={`w-full text-left ${isDisabled ? 'opacity-50 cursor-not-allowed' : ''}`}
          onClick={isDisabled ? undefined : onClick}
          onKeyDown={handleKeyDown}
          disabled={isDisabled}
          aria-disabled={isDisabled}
          aria-haspopup={hasChildren}
        >
          {renderItem(node)}
        </button>
      );
    }

    return (
      <button
        role="menuitem"
        className={`
          group w-full flex items-center justify-between px-4 py-3
          text-left transition-colors duration-150
          ${
            isDisabled
              ? 'opacity-50 cursor-not-allowed'
              : 'hover:bg-gray-100 focus:bg-gray-100 active:bg-gray-200'
          }
          focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500
        `}
        onClick={isDisabled ? undefined : onClick}
        onKeyDown={handleKeyDown}
        disabled={isDisabled}
        aria-disabled={isDisabled}
        aria-haspopup={hasChildren}
        aria-label={node.description || node.title}
      >
        <div className="flex items-center gap-3 min-w-0 flex-1">
          {IconComponent && (
            <IconComponent
              className="w-5 h-5 text-gray-600 flex-shrink-0"
              aria-hidden="true"
            />
          )}
          <div className="min-w-0 flex-1">
            <div className="font-medium text-gray-900 truncate">
              {node.title}
            </div>
            {node.description && (
              <div className="text-sm text-gray-500 truncate">
                {node.description}
              </div>
            )}
          </div>
        </div>
        {hasChildren && (
          <FiChevronRight
            className="w-5 h-5 text-gray-400 flex-shrink-0 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        )}
      </button>
    );
  }
);

MenuItem.displayName = 'MenuItem';

