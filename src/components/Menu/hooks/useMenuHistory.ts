/**
 * Custom hook for managing menu navigation history and state.
 * Maintains a stack-based history system for nested menu navigation.
 */

import { useState, useCallback, useMemo } from 'react';
import type { MenuNode, Direction, HistoryEntry } from '../types';
import { findNodeById } from '../utils';

export interface UseMenuHistoryReturn {
  /** Current menu nodes to display */
  currentNodes: MenuNode[];
  
  /** Current level title */
  currentTitle: string;
  
  /** Animation direction for transitions */
  direction: Direction;
  
  /** Whether we can navigate back */
  canGoBack: boolean;
  
  /** Navigate into a submenu */
  push: (node: MenuNode) => void;
  
  /** Navigate back to previous level */
  pop: () => void;
  
  /** Reset to root level */
  reset: () => void;
  
  /** Current history depth */
  depth: number;
}

/**
 * Hook for managing hierarchical menu navigation with history.
 * 
 * @param menuData - Root menu data
 * @param initialId - Optional initial node ID to navigate to
 * @returns Menu history state and navigation functions
 */
export function useMenuHistory(
  menuData: MenuNode[],
  initialId?: string
): UseMenuHistoryReturn {
  // Initialize history with root level
  const initialHistory: HistoryEntry[] = useMemo(() => {
    const rootEntry: HistoryEntry = {
      id: null,
      nodes: menuData,
      title: 'Menu',
    };
    
    // If initialId provided, try to navigate to it
    if (initialId) {
      const node = findNodeById(menuData, initialId);
      if (node?.children) {
        return [
          rootEntry,
          {
            id: node.id,
            nodes: node.children,
            title: node.title,
          },
        ];
      }
    }
    
    return [rootEntry];
  }, [menuData, initialId]);

  const [history, setHistory] = useState<HistoryEntry[]>(initialHistory);
  const [direction, setDirection] = useState<Direction>(1);

  // Current level is always the last item in history
  const currentLevel = history[history.length - 1];

  /**
   * Navigate into a submenu by pushing onto history stack.
   */
  const push = useCallback((node: MenuNode) => {
    if (!node.children || node.children.length === 0) {
      return;
    }

    setDirection(1); // Moving forward (left to right)
    setHistory((prev) => [
      ...prev,
      {
        id: node.id,
        nodes: node.children!,
        title: node.title,
      },
    ]);
  }, []);

  /**
   * Navigate back to previous level by popping from history stack.
   */
  const pop = useCallback(() => {
    if (history.length <= 1) {
      return; // Can't go back from root
    }

    setDirection(-1); // Moving backward (right to left)
    setHistory((prev) => prev.slice(0, -1));
  }, [history.length]);

  /**
   * Reset navigation to root level.
   */
  const reset = useCallback(() => {
    if (history.length === 1) {
      return;
    }

    setDirection(-1);
    setHistory((prev) => [prev[0]]);
  }, [history.length]);

  return {
    currentNodes: currentLevel.nodes,
    currentTitle: currentLevel.title,
    direction,
    canGoBack: history.length > 1,
    push,
    pop,
    reset,
    depth: history.length,
  };
}

