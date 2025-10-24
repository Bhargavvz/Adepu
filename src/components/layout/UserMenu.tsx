'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { User } from '@/types';
import { useAuth } from '@/hooks/useAuth';
import { formatName } from '@/lib/utils/formatters';
import { isAdmin } from '@/lib/utils/permissions';
import { User as UserIcon, Settings, LogOut, Shield } from 'lucide-react';

interface UserMenuProps {
  user: User;
}

const UserMenu = ({ user }: UserMenuProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const { logout } = useAuth();

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleLogout = async () => {
    try {
      await logout();
      setIsOpen(false);
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 rounded-full focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
        aria-haspopup="true"
        aria-expanded={isOpen}
      >
        {user.profilePhotoUrl ? (
          <img
            src={user.profilePhotoUrl}
            alt={formatName(user.firstName, user.lastName)}
            className="h-8 w-8 rounded-full object-cover"
          />
        ) : (
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <span className="text-sm font-medium">
              {user.firstName.charAt(0)}
              {user.lastName.charAt(0)}
            </span>
          </div>
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 z-50 mt-2 w-56 origin-top-right rounded-md bg-background shadow-lg ring-1 ring-black/5 focus:outline-none">
          <div className="p-1">
            <div className="flex items-center px-4 py-2">
              <div className="mr-3">
                {user.profilePhotoUrl ? (
                  <img
                    src={user.profilePhotoUrl}
                    alt={formatName(user.firstName, user.lastName)}
                    className="h-10 w-10 rounded-full object-cover"
                  />
                ) : (
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <span className="text-lg font-medium">
                      {user.firstName.charAt(0)}
                      {user.lastName.charAt(0)}
                    </span>
                  </div>
                )}
              </div>
              <div>
                <p className="text-sm font-medium">{formatName(user.firstName, user.lastName)}</p>
                <p className="text-xs text-muted-foreground">{user.email}</p>
              </div>
            </div>

            <div className="border-t border-border my-1"></div>

            <Link
              href="/profile"
              className="flex items-center px-4 py-2 text-sm text-foreground hover:bg-muted rounded"
              onClick={() => setIsOpen(false)}
            >
              <UserIcon className="mr-2 h-4 w-4" />
              <span>Profile</span>
            </Link>

            <Link
              href="/profile/settings"
              className="flex items-center px-4 py-2 text-sm text-foreground hover:bg-muted rounded"
              onClick={() => setIsOpen(false)}
            >
              <Settings className="mr-2 h-4 w-4" />
              <span>Settings</span>
            </Link>

            {isAdmin(user) && (
              <Link
                href="/admin"
                className="flex items-center px-4 py-2 text-sm text-foreground hover:bg-muted rounded"
                onClick={() => setIsOpen(false)}
              >
                <Shield className="mr-2 h-4 w-4" />
                <span>Admin Panel</span>
              </Link>
            )}

            <div className="border-t border-border my-1"></div>

            <button
              onClick={handleLogout}
              className="flex w-full items-center px-4 py-2 text-sm text-foreground hover:bg-muted rounded"
            >
              <LogOut className="mr-2 h-4 w-4" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserMenu;