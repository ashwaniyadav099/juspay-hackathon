/**
 * Utility functions for menu navigation and data manipulation.
 */

import type { MenuNode } from './types';

/**
 * Recursively finds a menu node by its ID in the menu tree.
 * 
 * @param nodes - Array of menu nodes to search
 * @param id - Target node ID
 * @returns The found MenuNode or undefined
 */
export function findNodeById(
  nodes: MenuNode[],
  id: string
): MenuNode | undefined {
  for (const node of nodes) {
    if (node.id === id) {
      return node;
    }
    if (node.children) {
      const found = findNodeById(node.children, id);
      if (found) return found;
    }
  }
  return undefined;
}

/**
 * Builds a breadcrumb path from root to a specific node.
 * 
 * @param nodes - Root menu nodes
 * @param targetId - Target node ID
 * @returns Array of node IDs representing the path
 */
export function buildBreadcrumb(
  nodes: MenuNode[],
  targetId: string
): string[] {
  const path: string[] = [];
  
  function traverse(currentNodes: MenuNode[], currentPath: string[]): boolean {
    for (const node of currentNodes) {
      const newPath = [...currentPath, node.id];
      
      if (node.id === targetId) {
        path.push(...newPath);
        return true;
      }
      
      if (node.children && traverse(node.children, newPath)) {
        return true;
      }
    }
    return false;
  }
  
  traverse(nodes, []);
  return path;
}

/**
 * Gets the icon component from react-icons based on icon name.
 * 
 * @param iconName - Name of the icon from react-icons
 * @returns Icon component or null
 */
export async function getIcon(iconName?: string): Promise<React.ComponentType | null> {
  if (!iconName) return null;
  
  try {
    // Dynamically import icon based on prefix
    const iconModule = await import('react-icons/fi');
    return (iconModule as any)[iconName] || null;
  } catch {
    return null;
  }
}

/**
 * Checks if user prefers reduced motion.
 * 
 * @returns true if reduced motion is preferred
 */
export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  
  const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  return mediaQuery.matches;
}

/**
 * Flattens menu tree to get all node IDs.
 * 
 * @param nodes - Menu nodes to flatten
 * @returns Array of all node IDs
 */
export function flattenNodeIds(nodes: MenuNode[]): string[] {
  const ids: string[] = [];
  
  function traverse(currentNodes: MenuNode[]): void {
    for (const node of currentNodes) {
      ids.push(node.id);
      if (node.children) {
        traverse(node.children);
      }
    }
  }
  
  traverse(nodes);
  return ids;
}

