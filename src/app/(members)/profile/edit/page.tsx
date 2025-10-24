'use client';

import { useState } from 'react';
import { User } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { Camera, Save, ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

// Mock data - in a real app, this would come from an API
const mockUser: User = {
  id: '1',
  email: 'robert.adepu@example.com',
  name: 'Robert Adepu',
  firstName: 'Robert',
  lastName: 'Adepu',
  role: 'admin',
  profilePhotoUrl: '/images/users/robert.jpg',
  bio: 'Family historian and website administrator with a passion for preserving our heritage.',
  location: 'Hyderabad, India',
  joinDate: '2023-01-15',
  lastActive: '2024-03-22',
  isPrivate: false,
  twoFactorEnabled: true,
  generation: 5
};

export default function EditProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState<User>(mockUser);

  const handleChange = (field: keyof User, value: string | boolean | number) => {
    setUser(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would call an API to update the user
    console.log('Updating user:', user);
    alert('Profile updated successfully!');
    router.push('/profile');
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <Button 
        onClick={() => router.push('/profile')} 
        variant="ghost" 
        className="mb-6"
      >
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to Profile
      </Button>
      
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Edit Profile</h1>
        <p className="text-muted-foreground">
          Update your personal information
        </p>
      </div>

      <Card>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="flex flex-col items-center mb-6">
              <div className="relative">
                <div className="h-32 w-32 rounded-full bg-muted flex items-center justify-center overflow-hidden">
                  {user.profilePhotoUrl ? (
                    <Image 
                      src={user.profilePhotoUrl} 
                      alt={user.name} 
                      className="h-32 w-32 object-cover"
                      width={128}
                      height={128}
                    />
                  ) : (
                    <div className="h-16 w-16 bg-muted rounded-full"></div>
                  )}
                </div>
                <Button 
                  size="sm" 
                  className="absolute bottom-0 right-0 rounded-full h-8 w-8 p-0"
                  type="button"
                >
                  <Camera className="h-4 w-4" />
                </Button>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="firstName">First Name *</Label>
                <Input
                  id="firstName"
                  value={user.firstName}
                  onChange={(e) => handleChange('firstName', e.target.value)}
                  required
                />
              </div>
              
              <div>
                <Label htmlFor="lastName">Last Name *</Label>
                <Input
                  id="lastName"
                  value={user.lastName}
                  onChange={(e) => handleChange('lastName', e.target.value)}
                  required
                />
              </div>
              
              <div className="md:col-span-2">
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  value={user.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  required
                />
              </div>
              
              <div>
                <Label htmlFor="location">Location</Label>
                <Input
                  id="location"
                  value={user.location || ''}
                  onChange={(e) => handleChange('location', e.target.value)}
                />
              </div>
              
              <div>
                <Label htmlFor="generation">Generation</Label>
                <Select 
                  value={user.generation?.toString() || ''} 
                  onValueChange={(value) => handleChange('generation', parseInt(value))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select generation" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1st Generation</SelectItem>
                    <SelectItem value="2">2nd Generation</SelectItem>
                    <SelectItem value="3">3rd Generation</SelectItem>
                    <SelectItem value="4">4th Generation</SelectItem>
                    <SelectItem value="5">5th Generation</SelectItem>
                    <SelectItem value="6">6th Generation</SelectItem>
                    <SelectItem value="7">7th Generation</SelectItem>
                    <SelectItem value="8">8th Generation</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="md:col-span-2">
                <Label htmlFor="bio">Bio</Label>
                <Textarea
                  id="bio"
                  value={user.bio || ''}
                  onChange={(e) => handleChange('bio', e.target.value)}
                  rows={4}
                />
              </div>
            </div>
            
            <div className="flex justify-end gap-3">
              <Button 
                type="button" 
                variant="outline"
                onClick={() => router.push('/profile')}
              >
                Cancel
              </Button>
              <Button type="submit">
                <Save className="mr-2 h-4 w-4" />
                Save Changes
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}