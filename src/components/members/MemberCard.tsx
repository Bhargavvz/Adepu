'use client';

import { User } from '@/types';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { MapPin, Users, Calendar } from 'lucide-react';
import { formatName } from '@/lib/utils/formatters';
import Link from 'next/link';

interface MemberCardProps {
  user: User;
  onClick?: () => void;
}

const MemberCard = ({ user, onClick }: MemberCardProps) => {
  return (
    <Card 
      className="overflow-hidden hover:shadow-md transition-shadow cursor-pointer"
      onClick={onClick}
    >
      <div className="p-6">
        <div className="flex items-center gap-4">
          <Avatar className="h-16 w-16">
            {user.profilePhotoUrl ? (
              <AvatarImage src={user.profilePhotoUrl} alt={formatName(user.firstName, user.lastName)} />
            ) : (
              <AvatarFallback className="text-lg">
                {user.firstName.charAt(0)}{user.lastName.charAt(0)}
              </AvatarFallback>
            )}
          </Avatar>
          
          <div className="flex-1">
            <h3 className="font-semibold text-lg">{formatName(user.firstName, user.lastName)}</h3>
            <p className="text-sm text-muted-foreground capitalize">{user.role}</p>
            
            {user.generation && (
              <div className="flex items-center gap-1 mt-1">
                <Users className="h-3 w-3 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">Generation {user.generation}</span>
              </div>
            )}
          </div>
        </div>
        
        {user.location && (
          <div className="flex items-center gap-2 mt-4 text-sm">
            <MapPin className="h-4 w-4 text-muted-foreground" />
            <span className="text-muted-foreground">{user.location}</span>
          </div>
        )}
        
        <div className="flex items-center gap-2 mt-2 text-sm">
          <Calendar className="h-4 w-4 text-muted-foreground" />
          <span className="text-muted-foreground">
            Joined {new Date(user.joinDate).toLocaleDateString()}
          </span>
        </div>
        
        {user.bio && (
          <p className="mt-4 text-sm line-clamp-2">
            {user.bio}
          </p>
        )}
        
        <div className="mt-6">
          <Button variant="outline" className="w-full" asChild>
            <Link href={`/members/${user.id}`}>View Profile</Link>
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default MemberCard;