'use client';

import { useState, useEffect } from 'react';
import { User } from '@/types';
import MemberCard from '@/components/members/MemberCard';
import MemberSearch from '@/components/members/MemberSearch';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Grid, List, Users as UsersIcon } from 'lucide-react';
import LoadingSpinner from '@/components/shared/LoadingSpinner';
import Image from 'next/image';

export default function MembersPage() {
  const [members, setMembers] = useState<User[]>([]);
  const [filteredMembers, setFilteredMembers] = useState<User[]>([]);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [isLoading, setIsLoading] = useState(true);

  // Mock data for members
  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      const mockMembers: User[] = [
        {
          id: '1',
          email: 'grandfather@adepu.co.in',
          name: 'Grandfather Adepu',
          firstName: 'Grandfather',
          lastName: 'Adepu',
          role: 'member',
          profilePhotoUrl: '/images/grandfather.jpg',
          bio: 'Founder of our family legacy in modern times. A respected community leader and wise patriarch.',
          location: 'Mumbai, India',
          joinDate: '2020-01-15',
          lastActive: '2023-07-20',
          isPrivate: false,
          twoFactorEnabled: false,
          generation: 1,
        },
        {
          id: '2',
          email: 'grandmother@adepu.co.in',
          name: 'Grandmother Adepu',
          firstName: 'Grandmother',
          lastName: 'Adepu',
          role: 'member',
          profilePhotoUrl: '/images/grandmother.jpg',
          bio: 'A kind and nurturing matriarch who held our family together with love and wisdom.',
          location: 'Mumbai, India',
          joinDate: '2020-01-15',
          lastActive: '2023-07-18',
          isPrivate: false,
          twoFactorEnabled: false,
          generation: 1,
        },
        {
          id: '3',
          email: 'father@adepu.co.in',
          name: 'Father Adepu',
          firstName: 'Father',
          lastName: 'Adepu',
          role: 'member',
          profilePhotoUrl: '/images/father.jpg',
          bio: 'The eldest son who continued the family tradition of community service and education.',
          location: 'Delhi, India',
          joinDate: '2020-03-22',
          lastActive: '2023-07-21',
          isPrivate: false,
          twoFactorEnabled: true,
          generation: 2,
        },
        {
          id: '4',
          email: 'uncle@adepu.co.in',
          name: 'Uncle Adepu',
          firstName: 'Uncle',
          lastName: 'Adepu',
          role: 'member',
          profilePhotoUrl: '/images/uncle.jpg',
          bio: 'A successful entrepreneur who established several businesses that supported the family.',
          location: 'Bangalore, India',
          joinDate: '2020-05-10',
          lastActive: '2023-07-19',
          isPrivate: false,
          twoFactorEnabled: false,
          generation: 2,
        },
        {
          id: '5',
          email: 'mother@adepu.co.in',
          name: 'Mother Adepu',
          firstName: 'Mother',
          lastName: 'Adepu',
          role: 'member',
          profilePhotoUrl: '/images/mother.jpg',
          bio: 'A dedicated teacher who instilled the value of education in all her children.',
          location: 'Delhi, India',
          joinDate: '2020-03-22',
          lastActive: '2023-07-20',
          isPrivate: false,
          twoFactorEnabled: true,
          generation: 2,
        },
        {
          id: '6',
          email: 'aunt@adepu.co.in',
          name: 'Aunt Adepu',
          firstName: 'Aunt',
          lastName: 'Adepu',
          role: 'member',
          profilePhotoUrl: '/images/aunt.jpg',
          bio: 'A talented artist who captured many family moments through her paintings and photography.',
          location: 'Chennai, India',
          joinDate: '2020-06-15',
          lastActive: '2023-07-17',
          isPrivate: false,
          twoFactorEnabled: false,
          generation: 2,
        },
        {
          id: '7',
          email: 'brother@adepu.co.in',
          name: 'Brother Adepu',
          firstName: 'Brother',
          lastName: 'Adepu',
          role: 'member',
          profilePhotoUrl: '/images/brother.jpg',
          bio: 'An engineer who works on sustainable technology solutions for rural communities.',
          location: 'San Francisco, USA',
          joinDate: '2021-01-30',
          lastActive: '2023-07-21',
          isPrivate: false,
          twoFactorEnabled: true,
          generation: 3,
        },
        {
          id: '8',
          email: 'user@adepu.co.in',
          name: 'User Adepu',
          firstName: 'User',
          lastName: 'Adepu',
          role: 'member',
          profilePhotoUrl: '/images/user.jpg',
          bio: 'A passionate advocate for family history preservation and digital storytelling.',
          location: 'New York, USA',
          joinDate: '2021-02-15',
          lastActive: '2023-07-21',
          isPrivate: false,
          twoFactorEnabled: true,
          generation: 3,
        },
      ];
      
      setMembers(mockMembers);
      setFilteredMembers(mockMembers);
      setIsLoading(false);
    }, 1000);
  }, []);

  const handleSearch = (filters: {
    searchTerm: string;
    generation: string;
    location: string;
    sortBy: string;
  }) => {
    let result = [...members];
    
    // Apply search term filter
    if (filters.searchTerm) {
      const term = filters.searchTerm.toLowerCase();
      result = result.filter(member => 
        member.firstName.toLowerCase().includes(term) ||
        member.lastName.toLowerCase().includes(term) ||
        member.name.toLowerCase().includes(term) ||
        member.bio?.toLowerCase().includes(term)
      );
    }
    
    // Apply generation filter
    if (filters.generation !== 'all') {
      const gen = parseInt(filters.generation);
      result = result.filter(member => member.generation === gen);
    }
    
    // Apply location filter
    if (filters.location !== 'all') {
      result = result.filter(member => 
        member.location?.toLowerCase().includes(filters.location)
      );
    }
    
    // Apply sorting
    result.sort((a, b) => {
      switch (filters.sortBy) {
        case 'name':
          return a.firstName.localeCompare(b.firstName);
        case 'joinDate':
          return new Date(b.joinDate).getTime() - new Date(a.joinDate).getTime();
        case 'generation':
          return (a.generation || 0) - (b.generation || 0);
        default:
          return 0;
      }
    });
    
    setFilteredMembers(result);
  };

  const handleMemberClick = (member: User) => {
    console.log('Member clicked:', member);
  };

  if (isLoading) {
    return (
      <div className="container py-8">
        <div className="flex items-center justify-center h-96">
          <LoadingSpinner size="lg" />
        </div>
      </div>
    );
  }

  return (
    <div className="container py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Family Directory</h1>
        <p className="text-muted-foreground">
          Connect with your family members from around the world
        </p>
      </div>
      
      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <CardTitle className="flex items-center gap-2">
              <UsersIcon className="h-5 w-5" />
              Family Members
              <span className="text-base font-normal text-muted-foreground">
                ({filteredMembers.length} {filteredMembers.length === 1 ? 'member' : 'members'})
              </span>
            </CardTitle>
            
            <div className="flex items-center gap-2">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'outline'}
                size="icon"
                onClick={() => setViewMode('grid')}
              >
                <Grid className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'outline'}
                size="icon"
                onClick={() => setViewMode('list')}
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <MemberSearch onSearch={handleSearch} />
          
          {filteredMembers.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No members found matching your criteria</p>
            </div>
          ) : viewMode === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
              {filteredMembers.map(member => (
                <MemberCard 
                  key={member.id} 
                  user={member} 
                  onClick={() => handleMemberClick(member)}
                />
              ))}
            </div>
          ) : (
            <div className="space-y-4 mt-6">
              {filteredMembers.map(member => (
                <div key={member.id} className="flex items-center gap-4 p-4 border rounded-lg hover:bg-muted/50">
                  <div className="flex-shrink-0">
                    {member.profilePhotoUrl ? (
                      <Image 
                        src={member.profilePhotoUrl} 
                        alt={member.name} 
                        className="h-16 w-16 rounded-full object-cover"
                        width={64}
                        height={64}
                      />
                    ) : (
                      <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="text-xl font-medium">
                          {member.firstName.charAt(0)}{member.lastName.charAt(0)}
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold">{member.name}</h3>
                    <p className="text-sm text-muted-foreground capitalize">{member.role}</p>
                    {member.location && (
                      <p className="text-sm text-muted-foreground">{member.location}</p>
                    )}
                    {member.bio && (
                      <p className="text-sm mt-2 line-clamp-2">{member.bio}</p>
                    )}
                  </div>
                  <Button variant="outline" onClick={() => handleMemberClick(member)}>
                    View Profile
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}