'use client';

import { FamilyTreeNode } from '@/types';
import { cn } from '@/lib/utils';
import { User, Lock } from 'lucide-react';
import Image from 'next/image';

interface PersonNodeProps {
  node: FamilyTreeNode;
  onClick: () => void;
  isPrivate?: boolean;
}

const PersonNode = ({ node, onClick, isPrivate }: PersonNodeProps) => {
  return (
    <div 
      className={cn(
        "relative flex flex-col items-center p-4 rounded-lg border bg-background shadow-sm cursor-pointer transition-all hover:shadow-md",
        isPrivate && "opacity-50"
      )}
      onClick={onClick}
    >
      {/* Person Image or Icon */}
      <div className="relative mb-2">
        {node.photoUrl ? (
          <div className="h-16 w-16 rounded-full overflow-hidden">
            <Image 
              src={node.photoUrl} 
              alt={node.name} 
              width={64}
              height={64}
              className="object-cover"
            />
          </div>
        ) : (
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
            <User className="h-8 w-8 text-primary" />
          </div>
        )}
        
        {/* Private indicator */}
        {isPrivate && (
          <div className="absolute -bottom-1 -right-1 rounded-full bg-muted p-1">
            <Lock className="h-3 w-3 text-muted-foreground" />
          </div>
        )}
      </div>
      
      {/* Person Info */}
      <div className="text-center">
        <h3 className="font-medium">{node.name}</h3>
        <p className="text-sm text-muted-foreground">
          {node.birthDate ? new Date(node.birthDate).getFullYear() : 'Unknown'} - 
          {node.deathDate ? new Date(node.deathDate).getFullYear() : 'Present'}
        </p>
        <p className="text-xs text-muted-foreground mt-1">
          Gen {node.generation}
        </p>
      </div>
      
      {/* Private overlay */}
      {isPrivate && (
        <div className="absolute inset-0 flex items-center justify-center rounded-lg bg-black/50">
          <Lock className="h-6 w-6 text-white" />
        </div>
      )}
    </div>
  );
};

export default PersonNode;