'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { User } from '@/types';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { isMember, isAdmin } from '@/lib/utils/permissions';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  user: User | null;
}

const MobileMenu = ({ isOpen, onClose, user }: MobileMenuProps) => {
  const pathname = usePathname();
  const router = useRouter();
  const [isClosing, setIsClosing] = useState(false);

  const publicNavItems = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'Recipes', href: '/recipes' },
    { name: 'Blog', href: '/blog' },
    { name: 'Hall of Fame', href: '/hall-of-fame' },
    { name: 'Contact', href: '/contact' },
    { name: 'Guestbook', href: '/guestbook' },
  ];

  const memberNavItems = [
    { name: 'Dashboard', href: '/dashboard' },
    { name: 'Family Tree', href: '/family-tree' },
    { name: 'Members', href: '/members' },
    { name: 'Events', href: '/events' },
    { name: 'Forum', href: '/forum' },
    { name: 'Documents', href: '/documents' },
    { name: 'Upload', href: '/upload' },
  ];

  const adminNavItems = [
    { name: 'Admin Dashboard', href: '/admin' },
    { name: 'User Management', href: '/admin/users' },
    { name: 'Moderation', href: '/admin/moderation' },
    { name: 'Settings', href: '/admin/settings' },
  ];

  const handleNavigation = (href: string) => {
    setIsClosing(true);
    setTimeout(() => {
      onClose();
      router.push(href);
    }, 300);
  };

  const isActive = (href: string) => {
    return pathname === href || pathname.startsWith(href + '/');
  };

  if (!isOpen && !isClosing) return null;

  return (
    <div 
      className={cn(
        'fixed inset-0 z-50 bg-background/80 backdrop-blur-sm md:hidden',
        isClosing ? 'animate-fade-out' : 'animate-fade-in'
      )}
      onClick={onClose}
    >
      <div 
        className={cn(
          'fixed inset-y-0 left-0 z-50 w-4/5 max-w-sm bg-background p-6 shadow-lg',
          isClosing ? 'animate-slide-out-left' : 'animate-slide-in-left'
        )}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <span className="font-serif text-2xl font-bold text-primary">Adepu</span>
          </Link>
          <button
            onClick={onClose}
            className="p-2 text-foreground"
            aria-label="Close menu"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="mt-8 space-y-6">
          {/* Public Navigation */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-muted-foreground">PUBLIC</h3>
            <ul className="space-y-3">
              {publicNavItems.map((item) => (
                <li key={item.name}>
                  <button
                    onClick={() => handleNavigation(item.href)}
                    className={cn(
                      'w-full text-left text-base font-medium transition-colors',
                      isActive(item.href) 
                        ? 'text-primary' 
                        : 'text-foreground hover:text-primary'
                    )}
                  >
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Member Navigation */}
          {isMember(user) && (
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-muted-foreground">MEMBERS</h3>
              <ul className="space-y-3">
                {memberNavItems.map((item) => (
                  <li key={item.name}>
                    <button
                      onClick={() => handleNavigation(item.href)}
                      className={cn(
                        'w-full text-left text-base font-medium transition-colors',
                        isActive(item.href) 
                          ? 'text-primary' 
                          : 'text-foreground hover:text-primary'
                      )}
                    >
                      {item.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Admin Navigation */}
          {isAdmin(user) && (
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-muted-foreground">ADMIN</h3>
              <ul className="space-y-3">
                {adminNavItems.map((item) => (
                  <li key={item.name}>
                    <button
                      onClick={() => handleNavigation(item.href)}
                      className={cn(
                        'w-full text-left text-base font-medium transition-colors',
                        isActive(item.href) 
                          ? 'text-primary' 
                          : 'text-foreground hover:text-primary'
                      )}
                    >
                      {item.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Auth Actions */}
          {!user ? (
            <div className="pt-4">
              <div className="flex flex-col space-y-3">
                <Link
                  href="/login"
                  onClick={onClose}
                  className="rounded-md bg-primary px-4 py-2 text-center text-base font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  onClick={onClose}
                  className="rounded-md border border-primary px-4 py-2 text-center text-base font-medium text-primary transition-colors hover:bg-primary/10"
                >
                  Register
                </Link>
              </div>
            </div>
          ) : (
            <div className="pt-4">
              <Link
                href="/profile"
                onClick={onClose}
                className="block rounded-md bg-primary px-4 py-2 text-center text-base font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                View Profile
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MobileMenu;