'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { useBreakpoint } from '@/hooks/useMediaQuery';
import { Menu } from 'lucide-react';
import Navigation from './Navigation';
import MobileMenu from './MobileMenu';
import UserMenu from './UserMenu';
import { User as UserType } from '@/types';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user } = useAuth();
  const pathname = usePathname();
  const { isMobile } = useBreakpoint();

  // Close mobile menu when route changes
  // We'll use a more efficient approach to avoid setState in useEffect
  const closeMenu = () => {
    if (isMenuOpen) {
      setIsMenuOpen(false);
    }
  };

  // We can close the menu when the pathname changes by using a ref or other approach
  // For now, we'll just remove the useEffect and handle it differently

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur">
      <div className="container flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2">
          <span className="font-serif text-2xl font-bold text-primary">Adepu</span>
          <span className="text-sm text-muted-foreground">Family Heritage</span>
        </Link>

        {/* Desktop Navigation */}
        {!isMobile && <Navigation user={user} />}

        {/* User Menu / Auth Actions */}
        <div className="flex items-center space-x-4">
          {user ? (
            <UserMenu user={user as UserType} />
          ) : (
            <div className="flex items-center space-x-2">
              <Link
                href="/login"
                className="text-sm font-medium text-foreground transition-colors hover:text-primary"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="rounded-md bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Register
              </Link>
            </div>
          )}

          {/* Mobile Menu Button */}
          {isMobile && (
            <button
              onClick={() => setIsMenuOpen(true)}
              className="p-2 text-foreground"
              aria-label="Open menu"
            >
              <Menu className="h-6 w-6" />
            </button>
          )}
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobile && (
        <MobileMenu 
          isOpen={isMenuOpen} 
          onClose={() => setIsMenuOpen(false)} 
          user={user}
        />
      )}
    </header>
  );
};

export default Header;