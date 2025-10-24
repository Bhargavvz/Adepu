'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { User } from '@/types';
import { cn } from '@/lib/utils';
import { isMember, isAdmin } from '@/lib/utils/permissions';

interface NavigationProps {
  user: User | null;
}

const Navigation = ({ user }: NavigationProps) => {
  const pathname = usePathname();

  const publicNavItems = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'Recipes', href: '/recipes' },
    { name: 'Blog', href: '/blog' },
    { name: 'Hall of Fame', href: '/hall-of-fame' },
    { name: 'Contact', href: '/contact' },
  ];

  const memberNavItems = [
    { name: 'Family Tree', href: '/family-tree' },
    { name: 'Members', href: '/members' },
    { name: 'Events', href: '/events' },
    { name: 'Forum', href: '/forum' },
    { name: 'Documents', href: '/documents' },
  ];

  const adminNavItems = [
    { name: 'Admin', href: '/admin' },
  ];

  const isActive = (href: string) => {
    return pathname === href || pathname.startsWith(href + '/');
  };

  return (
    <nav className="hidden md:flex md:items-center md:space-x-8">
      {/* Public Navigation */}
      {publicNavItems.map((item) => (
        <Link
          key={item.name}
          href={item.href}
          className={cn(
            'text-sm font-medium transition-colors hover:text-primary',
            isActive(item.href) ? 'text-primary' : 'text-foreground/80'
          )}
        >
          {item.name}
        </Link>
      ))}

      {/* Member Navigation */}
      {isMember(user) && memberNavItems.map((item) => (
        <Link
          key={item.name}
          href={item.href}
          className={cn(
            'text-sm font-medium transition-colors hover:text-primary',
            isActive(item.href) ? 'text-primary' : 'text-foreground/80'
          )}
        >
          {item.name}
        </Link>
      ))}

      {/* Admin Navigation */}
      {isAdmin(user) && adminNavItems.map((item) => (
        <Link
          key={item.name}
          href={item.href}
          className={cn(
            'text-sm font-medium transition-colors hover:text-primary',
            isActive(item.href) ? 'text-primary' : 'text-foreground/80'
          )}
        >
          {item.name}
        </Link>
      ))}
    </nav>
  );
};

export default Navigation;