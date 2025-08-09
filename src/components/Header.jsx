import React, { useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <header className="absolute top-0 left-0 right-0 z-50 flex items-center p-6 lg:p-8 bg-transparent">
        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(true)}
          className="lg:hidden w-6 h-6 flex flex-col justify-center items-center space-y-1 smooth-transition hover:opacity-70"
          aria-label="Open menu"
        >
          <span className="w-6 h-0.5 bg-white smooth-transition"></span>
          <span className="w-6 h-0.5 bg-white smooth-transition"></span>
          <span className="w-6 h-0.5 bg-white smooth-transition"></span>
        </button>

        {/* Desktop Layout: Navigation + Logo */}
        <div className="hidden lg:flex items-center space-x-12">
          {/* Logo */}
          <h1 className="text-2xl font-bold text-white tracking-wide smooth-transition">room</h1>
          
          {/* Desktop Navigation */}
          <nav className="flex items-center space-x-8">
            <a href="#" className="text-white hover:text-gray-300 smooth-transition font-medium relative group">
              home
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white smooth-transition group-hover:w-full"></span>
            </a>
            <a href="#" className="text-white hover:text-gray-300 smooth-transition font-medium relative group">
              shop
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white smooth-transition group-hover:w-full"></span>
            </a>
            <a href="#" className="text-white hover:text-gray-300 smooth-transition font-medium relative group">
              about
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white smooth-transition group-hover:w-full"></span>
            </a>
            <a href="#" className="text-white hover:text-gray-300 smooth-transition font-medium relative group">
              contact
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white smooth-transition group-hover:w-full"></span>
            </a>
          </nav>
        </div>

        {/* Mobile Logo - Centered */}
        <div className="absolute left-1/2 transform -translate-x-1/2 lg:hidden">
          <h1 className="text-2xl font-bold text-white tracking-wide">room</h1>
        </div>

        {/* Spacer for mobile */}
        <div className="w-6 lg:hidden"></div>
      </header>

      {/* Mobile Menu Dialog */}
      <Dialog.Root open={isMenuOpen} onOpenChange={setIsMenuOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 bg-black/60 z-50 backdrop-blur-sm" />
          <Dialog.Content className="fixed top-0 left-0 right-0 bg-white p-6 z-50 shadow-lg animate-slide-in">
            <div className="flex items-center justify-between mb-8">
              <Dialog.Title className="text-2xl font-bold text-black">room</Dialog.Title>
              <Dialog.Close asChild>
                <button
                  className="w-8 h-8 flex items-center justify-center hover:bg-gray-100 rounded-md smooth-transition"
                  aria-label="Close menu"
                >
                  <span className="sr-only">Close</span>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M12 4L4 12M4 4L12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                </button>
              </Dialog.Close>
            </div>
            <nav className="flex flex-col space-y-6">
              <a href="#" className="text-black hover:text-gray-600 smooth-transition font-medium text-lg py-2">
                home
              </a>
              <a href="#" className="text-black hover:text-gray-600 smooth-transition font-medium text-lg py-2">
                shop
              </a>
              <a href="#" className="text-black hover:text-gray-600 smooth-transition font-medium text-lg py-2">
                about
              </a>
              <a href="#" className="text-black hover:text-gray-600 smooth-transition font-medium text-lg py-2">
                contact
              </a>
            </nav>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
};

export default Header;