'use client';

import { useState } from 'react';
import { FamilyTreeNode } from '@/types';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { formatDate } from '@/lib/utils/formatters';
import { User, Calendar, Heart, Users } from 'lucide-react';
import Image from 'next/image';

interface PersonDetailModalProps {
  node: FamilyTreeNode;
  isOpen: boolean;
  onClose: () => void;
  onEdit: () => void;
}

const PersonDetailModal = ({ node, isOpen, onClose, onEdit }: PersonDetailModalProps) => {
  const [activeTab, setActiveTab] = useState<'details' | 'family'>('details');

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3">
            {node.photoUrl ? (
              <div className="h-12 w-12 rounded-full overflow-hidden">
                <Image 
                  src={node.photoUrl} 
                  alt={node.name} 
                  width={48}
                  height={48}
                  className="object-cover"
                />
              </div>
            ) : (
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <User className="h-6 w-6 text-primary" />
              </div>
            )}
            <div>
              <div className="text-xl font-bold">{node.name}</div>
              <div className="text-sm text-muted-foreground">
                Generation {node.generation}
              </div>
            </div>
          </DialogTitle>
        </DialogHeader>
        
        <div className="border-b">
          <div className="flex">
            <Button
              variant={activeTab === 'details' ? 'default' : 'ghost'}
              onClick={() => setActiveTab('details')}
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary"
            >
              Details
            </Button>
            <Button
              variant={activeTab === 'family' ? 'default' : 'ghost'}
              onClick={() => setActiveTab('family')}
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary"
            >
              Family
            </Button>
          </div>
        </div>
        
        <div className="py-4">
          {activeTab === 'details' ? (
            <div className="space-y-4">
              {node.bio && (
                <div>
                  <h3 className="font-medium mb-2">Biography</h3>
                  <p className="text-muted-foreground">{node.bio}</p>
                </div>
              )}
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {node.birthDate && (
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span>
                      <span className="font-medium">Born:</span> {formatDate(node.birthDate)}
                    </span>
                  </div>
                )}
                
                {node.deathDate && (
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span>
                      <span className="font-medium">Died:</span> {formatDate(node.deathDate)}
                    </span>
                  </div>
                )}
                
                {node.userId && (
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <span>Connected to family member profile</span>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <h3 className="font-medium mb-2">Immediate Family</h3>
                <div className="space-y-2">
                  {node.spouseIds.length > 0 && (
                    <div className="flex items-center gap-2">
                      <Heart className="h-4 w-4 text-muted-foreground" />
                      <span>
                        <span className="font-medium">Spouse(s):</span> {node.spouseIds.length} partner(s)
                      </span>
                    </div>
                  )}
                  
                  {node.childIds.length > 0 && (
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-muted-foreground" />
                      <span>
                        <span className="font-medium">Children:</span> {node.childIds.length} child(ren)
                      </span>
                    </div>
                  )}
                  
                  {node.parentId && (
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-muted-foreground" />
                      <span>
                        <span className="font-medium">Parent:</span> Parent information
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
        
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
          <Button onClick={onEdit}>
            Edit Information
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default PersonDetailModal;