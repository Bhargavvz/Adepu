'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useNotification } from '@/hooks/useNotification';
import { FamilyTreeNode } from '@/types';
import FamilyTreeVisualization from '@/components/family/FamilyTreeVisualization';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import LoadingSpinner from '@/components/shared/LoadingSpinner';

export default function FamilyTreePage() {
  const { user } = useAuth();
  const { addNotification } = useNotification();
  const [nodes, setNodes] = useState<FamilyTreeNode[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Mock data for family tree nodes
  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      const mockNodes: FamilyTreeNode[] = [
        {
          id: '1',
          name: 'Grandfather Adepu',
          firstName: 'Grandfather',
          lastName: 'Adepu',
          birthDate: '1920-05-15',
          deathDate: '2005-11-30',
          bio: 'Founder of our family legacy in modern times. A respected community leader and wise patriarch.',
          photoUrl: '/images/grandfather.jpg',
          generation: 1,
          isPrivate: false,
          spouseIds: ['2'],
          childIds: ['3', '4'],
        },
        {
          id: '2',
          name: 'Grandmother Adepu',
          firstName: 'Grandmother',
          lastName: 'Adepu',
          birthDate: '1925-08-22',
          deathDate: '2010-03-10',
          bio: 'A kind and nurturing matriarch who held our family together with love and wisdom.',
          photoUrl: '/images/grandmother.jpg',
          generation: 1,
          isPrivate: false,
          spouseIds: ['1'],
          childIds: ['3', '4'],
        },
        {
          id: '3',
          name: 'Father Adepu',
          firstName: 'Father',
          lastName: 'Adepu',
          birthDate: '1950-12-03',
          bio: 'The eldest son who continued the family tradition of community service and education.',
          photoUrl: '/images/father.jpg',
          generation: 2,
          isPrivate: false,
          spouseIds: ['5'],
          childIds: ['7', '8'],
          parentId: '1',
        },
        {
          id: '4',
          name: 'Uncle Adepu',
          firstName: 'Uncle',
          lastName: 'Adepu',
          birthDate: '1955-07-18',
          bio: 'A successful entrepreneur who established several businesses that supported the family.',
          generation: 2,
          isPrivate: false,
          spouseIds: ['6'],
          childIds: ['9'],
          parentId: '1',
        },
        {
          id: '5',
          name: 'Mother Adepu',
          firstName: 'Mother',
          lastName: 'Adepu',
          birthDate: '1952-03-27',
          bio: 'A dedicated teacher who instilled the value of education in all her children.',
          photoUrl: '/images/mother.jpg',
          generation: 2,
          isPrivate: false,
          spouseIds: ['3'],
          childIds: ['7', '8'],
        },
        {
          id: '6',
          name: 'Aunt Adepu',
          firstName: 'Aunt',
          lastName: 'Adepu',
          birthDate: '1958-11-14',
          bio: 'A talented artist who captured many family moments through her paintings and photography.',
          generation: 2,
          isPrivate: false,
          spouseIds: ['4'],
          childIds: ['9'],
        },
        {
          id: '7',
          name: 'Brother Adepu',
          firstName: 'Brother',
          lastName: 'Adepu',
          birthDate: '1980-01-15',
          bio: 'An engineer who works on sustainable technology solutions for rural communities.',
          photoUrl: '/images/brother.jpg',
          generation: 3,
          isPrivate: false,
          spouseIds: ['10'],
          childIds: ['11'],
          parentId: '3',
        },
        {
          id: '8',
          name: 'User Adepu',
          firstName: user?.firstName || 'User',
          lastName: user?.lastName || 'Adepu',
          birthDate: '1985-09-22',
          bio: 'A passionate advocate for family history preservation and digital storytelling.',
          photoUrl: user?.profilePhotoUrl || '/images/user.jpg',
          generation: 3,
          isPrivate: false,
          spouseIds: [],
          childIds: [],
          parentId: '3',
          userId: user?.id,
        },
        {
          id: '9',
          name: 'Cousin Adepu',
          firstName: 'Cousin',
          lastName: 'Adepu',
          birthDate: '1988-04-30',
          bio: 'A medical professional dedicated to serving underserved communities around the world.',
          generation: 3,
          isPrivate: false,
          spouseIds: [],
          childIds: [],
          parentId: '4',
        },
        {
          id: '10',
          name: 'Sister-in-law Adepu',
          firstName: 'Sister-in-law',
          lastName: 'Adepu',
          birthDate: '1983-12-10',
          bio: 'A chef who specializes in traditional family recipes and runs a popular cooking blog.',
          generation: 3,
          isPrivate: false,
          spouseIds: ['7'],
          childIds: ['11'],
        },
        {
          id: '11',
          name: 'Niece Adepu',
          firstName: 'Niece',
          lastName: 'Adepu',
          birthDate: '2010-06-18',
          bio: 'A bright young student with interests in science and technology.',
          generation: 4,
          isPrivate: true, // Private for non-members
          spouseIds: [],
          childIds: [],
          parentId: '7',
        },
      ];
      
      setNodes(mockNodes);
      setIsLoading(false);
    }, 1000);
  }, [user]);

  const handleNodeClick = (node: FamilyTreeNode) => {
    console.log('Node clicked:', node);
  };

  const handleAddPerson = () => {
    addNotification({
      type: 'info',
      message: 'Add person functionality would be implemented here',
    });
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="container py-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-bold">Family Tree</h1>
          <p className="text-muted-foreground">
            Explore your family heritage and connections
          </p>
        </div>
        <Button onClick={handleAddPerson}>
          <Plus className="mr-2 h-4 w-4" />
          Add Person
        </Button>
      </div>
      
      <Card className="h-[calc(100vh-200px)]">
        <CardHeader>
          <CardTitle>Interactive Family Tree</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <FamilyTreeVisualization 
            nodes={nodes} 
            onNodeClick={handleNodeClick}
            onAddPerson={handleAddPerson}
          />
        </CardContent>
      </Card>
    </div>
  );
}