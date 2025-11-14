/**
 * Example application demonstrating the nested sliding menu component.
 * Shows usage with a centered trigger button and selection handling.
 */

import { useState } from 'react';
import { FiMenu } from 'react-icons/fi';
import { Menu } from './components/Menu';
import type { MenuNode } from './components/Menu/types';
import { SAMPLE_MENU } from './data/sampleMenu';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const handleSelect = (item: MenuNode) => {
    console.log('Selected menu item:', {
      id: item.id,
      title: item.title,
      href: item.href,
    });

    // Simulate navigation
    if (item.href) {
      console.log(`Navigating to: ${item.href}`);
      
    }
  };

  return (
    <div className="min-h-screen relative bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center p-4">
      <div className="absolute top-5 left-5 ">
        <img src="./images/Juspay_logo.png" alt="Logo" className="w-[100px] h-auto" />
      </div>
      <div className="text-center space-y-6">     
        <button
          onClick={() => setIsMenuOpen(true)}
          aria-expanded={isMenuOpen}
          aria-label="Open navigation menu"
          className="
            inline-flex items-center gap-3 px-6 py-3
            bg-blue-600 hover:bg-blue-700 active:bg-blue-800
            text-white font-semibold rounded-lg shadow-lg
            transition-all duration-200
            focus:outline-none focus:ring-4 focus:ring-blue-300
            hover:shadow-xl hover:scale-105
            active:scale-95
          "
        >
          <FiMenu className="w-5 h-5" aria-hidden="true" />
          <span>Open Menu</span>
        </button>
      </div>  

      <Menu
        menuData={SAMPLE_MENU}
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        onSelect={handleSelect}
      />
    </div>
  );
}

export default App;
