# Nested Sliding Menu - Usage Guide

A production-ready, fully accessible, mobile-responsive nested sliding menu component built with React, TypeScript, Tailwind CSS, and Framer Motion.

## Features

- ✨ Smooth direction-aware sliding animations between menu levels
- ⌨️ Full keyboard navigation support
- ♿ WCAG 2.1 compliant accessibility
- 📱 Responsive design (mobile-first)
- 🎨 Customizable styling with Tailwind CSS
- 🚀 60fps performance optimized
- 🎯 Focus management and trap
- 🔄 Proper history stack navigation

## Installation

### 1. Install Dependencies

```bash
npm install framer-motion react-icons
npm install -D tailwindcss postcss autoprefixer
```

### 2. Configure Tailwind CSS

If you haven't already, initialize Tailwind:

```bash
npx tailwindcss init -p
```

Update your `tailwind.config.js`:

```javascript
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

Add Tailwind directives to your CSS file (e.g., `src/index.css`):

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

### 3. Copy Component Files

Copy the `src/components/Menu` directory to your project.

## Basic Usage

```tsx
import { useState } from 'react';
import { Menu } from './components/Menu';
import type { MenuNode } from './components/Menu/types';

const menuData: MenuNode[] = [
  {
    id: 'home',
    title: 'Home',
    href: '/home',
    icon: 'FiHome',
  },
  {
    id: 'settings',
    title: 'Settings',
    icon: 'FiSettings',
    children: [
      {
        id: 'profile',
        title: 'Profile',
        href: '/settings/profile',
      },
    ],
  },
];

function App() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button onClick={() => setIsOpen(true)}>
        Open Menu
      </button>

      <Menu
        menuData={menuData}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onSelect={(item) => {
          console.log('Selected:', item);
          // Handle navigation here
        }}
      />
    </>
  );
}
```

## API Reference

### Menu Component Props

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `menuData` | `MenuNode[]` | Yes | Array of menu items |
| `isOpen` | `boolean` | Yes | Controls menu visibility |
| `onClose` | `() => void` | Yes | Callback when menu should close |
| `onSelect` | `(item: MenuNode) => void` | No | Callback when leaf item is selected |
| `initialId` | `string` | No | Initial menu level to display |
| `className` | `string` | No | Additional CSS classes |
| `renderItem` | `(node: MenuNode) => React.ReactNode` | No | Custom item renderer |

### MenuNode Type

```typescript
type MenuNode = {
  id: string;              // Unique identifier
  title: string;           // Display title
  description?: string;    // Optional description
  href?: string;           // URL for leaf items
  icon?: string;           // Icon name from react-icons/fi
  children?: MenuNode[];   // Nested menu items
  disabled?: boolean;      // Disable item
};
```

## Keyboard Controls

| Key | Action |
|-----|--------|
| `↑` / `↓` | Navigate between menu items |
| `→` | Open submenu (if available) |
| `←` | Go back to previous level |
| `Enter` / `Space` | Activate selected item |
| `Home` | Jump to first item |
| `End` | Jump to last item |
| `Escape` | Close menu |
| `Tab` / `Shift+Tab` | Navigate focusable elements (trapped within menu) |

## Customization

### Styling

The component uses Tailwind utility classes. You can customize the appearance by:

1. **Passing custom classes:**
   ```tsx
   <Menu className="custom-menu" ... />
   ```

2. **Overriding Tailwind colors in your config:**
   ```javascript
   // tailwind.config.js
   theme: {
     extend: {
       colors: {
         primary: '#your-color',
       },
     },
   }
   ```

3. **Customizing component styles directly in the source files:**
   - `MenuItem.tsx` - Individual item styling
   - `MenuLevel.tsx` - Menu level and header styling
   - `MenuContainer.tsx` - Modal/backdrop styling

### Custom Item Renderer

Provide a custom render function for complete control over item appearance:

```tsx
<Menu
  menuData={menuData}
  renderItem={(node) => (
    <div className="custom-item">
      <span>{node.title}</span>
      {node.children && <span>→</span>}
    </div>
  )}
  {...otherProps}
/>
```

### Animation Configuration

Animations are handled by Framer Motion. To customize:

1. Edit the `variants` object in `MenuLevel.tsx`
2. Adjust transition timing in the motion components
3. Respect `prefers-reduced-motion` (already implemented)

Example:

```tsx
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
```

### Icons

The component supports react-icons (Feather Icons by default). Specify icon names from the `react-icons/fi` package:

```typescript
{
  id: 'home',
  title: 'Home',
  icon: 'FiHome',  // Must be a valid icon name from react-icons/fi
}
```

To use different icon packs, modify the `getIcon` function in `utils.ts`.

## Accessibility Features

- **ARIA attributes**: Proper roles, labels, and states
- **Focus management**: Focus trap within menu, focus restoration on close
- **Keyboard navigation**: Full keyboard support (see table above)
- **Screen reader support**: Meaningful labels and announcements
- **Reduced motion**: Respects user's motion preferences
- **High contrast**: Works with high contrast modes

## Responsive Behavior

- **Mobile (≤640px)**: Full-screen menu
- **Tablet/Desktop (>640px)**: Centered modal with max-width

Customize breakpoints in component styles or use Tailwind's responsive utilities.

## Performance Optimization

The component is optimized for 60fps animations:

- Uses CSS transforms (GPU-accelerated)
- Framer Motion's `AnimatePresence` for mounting/unmounting
- `React.memo` on `MenuItem` to prevent unnecessary re-renders
- Efficient event handling
- Proper use of `will-change` CSS property

## Testing

Run the included tests:

```bash
npm run test
```

Tests cover:
- Opening/closing the menu
- Navigation between levels
- Keyboard controls
- Focus management
- Accessibility attributes

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Incremental Improvements

Future enhancements you might consider:

1. **Lazy loading**: Load deep menu levels on-demand
2. **Search functionality**: Add a search bar to filter items
3. **Analytics hooks**: Track menu interactions
4. **Virtual scrolling**: For very long menu lists
5. **Multi-select mode**: Allow selecting multiple items
6. **Breadcrumb navigation**: Show full path at top
7. **Keyboard shortcuts**: Custom shortcuts for common actions
8. **Theming**: Dark mode support
9. **Animations**: Custom animation presets
10. **Persistence**: Remember last visited level

## Troubleshooting

### Menu doesn't open

- Ensure `isOpen` prop is being set to `true`
- Check for CSS conflicts that might hide the overlay
- Verify Tailwind CSS is properly configured

### Animations are choppy

- Check browser DevTools for layout thrashing
- Ensure no heavy operations during render
- Verify GPU acceleration is working

### Keyboard navigation not working

- Check if focus is trapped correctly
- Verify no other keyboard event listeners interfere
- Test in different browsers

### Icons not showing

- Ensure `react-icons` is installed
- Verify icon names are correct (must match `react-icons/fi`)
- Check console for import errors

## License

This component is provided as-is for use in your projects. Feel free to modify and adapt to your needs.

## Support

For issues, questions, or contributions, please refer to the project repository.

