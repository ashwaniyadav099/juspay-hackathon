/**
 * TypeScript type definitions for the nested sliding menu component.
 */

/**
 * Represents a single node in the menu tree structure.
 * Nodes can be either leaf items (with href) or parent nodes (with children).
 */
export type MenuNode = {
  /** Unique identifier for navigation and key mapping */
  id: string;
  
  /** Display title for the menu item */
  title: string;
  
  /** Optional description for additional context */
  description?: string;
  
  /** URL for leaf items; presence indicates a navigable endpoint */
  href?: string;
  
  /** Icon identifier from react-icons library */
  icon?: string;
  
  /** Child menu items for nested navigation */
  children?: MenuNode[];
  
  /** Indicates if the item should be disabled */
  disabled?: boolean;
};

/**
 * Direction of menu navigation for animation purposes
 */
export type Direction = 1 | -1;

/**
 * History entry in the navigation stack
 */
export interface HistoryEntry {
  /** ID of the menu level */
  id: string | null;
  
  /** Nodes at this level */
  nodes: MenuNode[];
  
  /** Title for the header */
  title: string;
}

/**
 * Props for the main Menu component
 */
export interface MenuProps {
  /** Menu data structure */
  menuData: MenuNode[];
  
  /** Controls menu visibility */
  isOpen: boolean;
  
  /** Callback when menu should close */
  onClose: () => void;
  
  /** Callback when a leaf item is selected */
  onSelect?: (item: MenuNode) => void;
  
  /** Optional initial menu level to display */
  initialId?: string;
  
  /** Additional CSS classes */
  className?: string;
  
  /** Optional custom renderer for menu items */
  renderItem?: (node: MenuNode) => React.ReactNode;
}

/**
 * Props for MenuContainer component
 */
export interface MenuContainerProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  returnFocusRef: React.RefObject<HTMLElement>;
}

/**
 * Props for MenuLevel component
 */
export interface MenuLevelProps {
  nodes: MenuNode[];
  onNavigate: (node: MenuNode) => void;
  onSelect: (node: MenuNode) => void;
  direction: Direction;
  title: string;
  showBack: boolean;
  onBack: () => void;
  renderItem?: (node: MenuNode) => React.ReactNode;
}

/**
 * Props for MenuItem component
 */
export interface MenuItemProps {
  node: MenuNode;
  onClick: () => void;
  renderItem?: (node: MenuNode) => React.ReactNode;
}

