/**
 * Custom hook for managing focus trap and keyboard navigation within the menu.
 * Ensures proper accessibility by trapping focus and handling keyboard events.
 */

import { useEffect, useRef, useCallback } from 'react';

export interface UseFocusManagementOptions {
  /** Whether the menu is open */
  isOpen: boolean;
  
  /** Callback when escape is pressed */
  onEscape: () => void;
  
  /** Element to return focus to when menu closes */
  returnFocusRef?: React.RefObject<HTMLElement>;
}

export interface UseFocusManagementReturn {
  /** Ref for the container element */
  containerRef: React.RefObject<HTMLDivElement | null>;
  
  /** Manually set focus to first focusable element */
  focusFirst: () => void;
  
  /** Manually set focus to last focusable element */
  focusLast: () => void;
}

/**
 * Hook for managing focus trap and keyboard navigation.
 * Implements WCAG 2.1 focus management guidelines for modal dialogs.
 * 
 * @param options - Focus management options
 * @returns Refs and utility functions for focus management
 */
export function useFocusManagement({
  isOpen,
  onEscape,
  returnFocusRef,
}: UseFocusManagementOptions): UseFocusManagementReturn {
  const containerRef = useRef<HTMLDivElement>(null);
  const previouslyFocusedElement = useRef<HTMLElement | null>(null);

  /**
   * Gets all focusable elements within the container.
   */
  const getFocusableElements = useCallback((): HTMLElement[] => {
    if (!containerRef.current) return [];

    const focusableSelectors = [
      'a[href]',
      'button:not([disabled])',
      'textarea:not([disabled])',
      'input:not([disabled])',
      'select:not([disabled])',
      '[tabindex]:not([tabindex="-1"])',
    ].join(',');

    const elements = containerRef.current.querySelectorAll<HTMLElement>(
      focusableSelectors
    );

    return Array.from(elements).filter(
      (el) => !el.hasAttribute('disabled') && el.offsetParent !== null
    );
  }, []);

  /**
   * Focus the first focusable element.
   */
  const focusFirst = useCallback(() => {
    const focusable = getFocusableElements();
    if (focusable.length > 0) {
      focusable[0].focus();
    }
  }, [getFocusableElements]);

  /**
   * Focus the last focusable element.
   */
  const focusLast = useCallback(() => {
    const focusable = getFocusableElements();
    if (focusable.length > 0) {
      focusable[focusable.length - 1].focus();
    }
  }, [getFocusableElements]);

  /**
   * Handle keyboard navigation and focus trap.
   */
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      // Handle Escape key
      if (event.key === 'Escape') {
        event.preventDefault();
        onEscape();
        return;
      }

      // Handle Tab for focus trap
      if (event.key === 'Tab') {
        const focusable = getFocusableElements();
        if (focusable.length === 0) return;

        const firstElement = focusable[0];
        const lastElement = focusable[focusable.length - 1];
        const activeElement = document.activeElement as HTMLElement;

        // Shift + Tab on first element -> focus last
        if (event.shiftKey && activeElement === firstElement) {
          event.preventDefault();
          lastElement.focus();
          return;
        }

        // Tab on last element -> focus first
        if (!event.shiftKey && activeElement === lastElement) {
          event.preventDefault();
          firstElement.focus();
          return;
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onEscape, getFocusableElements]);

  /**
   * Manage focus when menu opens/closes.
   */
  useEffect(() => {
    if (isOpen) {
      // Store currently focused element
      previouslyFocusedElement.current = document.activeElement as HTMLElement;

      // Focus first element in menu after a brief delay for animation
      setTimeout(() => {
        focusFirst();
      }, 100);
    } else {
      // Return focus to previously focused element
      if (returnFocusRef?.current) {
        returnFocusRef.current.focus();
      } else if (previouslyFocusedElement.current) {
        previouslyFocusedElement.current.focus();
      }
    }
  }, [isOpen, focusFirst, returnFocusRef]);

  return {
    containerRef,
    focusFirst,
    focusLast,
  };
}

