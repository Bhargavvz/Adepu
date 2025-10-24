'use client';

import { useState } from 'react';
import { User } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Camera, Save, Lock, User as UserIcon } from 'lucide-react';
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

export default function ProfilePage() {
  const [user, setUser] = useState<User>(mockUser);
  const [isEditing, setIsEditing] = useState(false);

  const handleChange = (field: keyof User, value: string | boolean | number) => {
    setUser(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would call an API to update the user
    console.log('Updating user:', user);
    alert('Profile updated successfully!');
    setIsEditing(false);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">My Profile</h1>
        <p className="text-muted-foreground">
          Manage your personal information and privacy settings
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Card */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Profile Picture</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col items-center">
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
                      <UserIcon className="h-16 w-16 text-muted-foreground" />
                    )}
                  </div>
                  <Button 
                    size="sm" 
                    className="absolute bottom-0 right-0 rounded-full h-8 w-8 p-0"
                  >
                    <Camera className="h-4 w-4" />
                  </Button>
                </div>
                <h2 className="text-xl font-bold mt-4">{user.name}</h2>
                <p className="text-muted-foreground text-sm">{user.email}</p>
                <div className="mt-2">
                  <span className="inline-flex items-center rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
                    {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Account Stats */}
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Account Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-muted-foreground">Member Since</p>
                  <p className="font-medium">{new Date(user.joinDate).toLocaleDateString()}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Last Active</p>
                  <p className="font-medium">{new Date(user.lastActive).toLocaleDateString()}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Generation</p>
                  <p className="font-medium">{user.generation}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Profile Form */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <CardTitle>Profile Details</CardTitle>
                <Button 
                  variant={isEditing ? "outline" : "default"} 
                  onClick={() => setIsEditing(!isEditing)}
                >
                  {isEditing ? "Cancel" : "Edit Profile"}
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="firstName">First Name</Label>
                    {isEditing ? (
                      <Input
                        id="firstName"
                        value={user.firstName}
                        onChange={(e) => handleChange('firstName', e.target.value)}
                      />
                    ) : (
                      <p className="font-medium">{user.firstName}</p>
                    )}
                  </div>
                  
                  <div>
                    <Label htmlFor="lastName">Last Name</Label>
                    {isEditing ? (
                      <Input
                        id="lastName"
                        value={user.lastName}
                        onChange={(e) => handleChange('lastName', e.target.value)}
                      />
                    ) : (
                      <p className="font-medium">{user.lastName}</p>
                    )}
                  </div>
                  
                  <div className="md:col-span-2">
                    <Label htmlFor="email">Email</Label>
                    {isEditing ? (
                      <Input
                        id="email"
                        type="email"
                        value={user.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                      />
                    ) : (
                      <p className="font-medium">{user.email}</p>
                    )}
                  </div>
                  
                  <div className="md:col-span-2">
                    <Label htmlFor="location">Location</Label>
                    {isEditing ? (
                      <Input
                        id="location"
                        value={user.location || ''}
                        onChange={(e) => handleChange('location', e.target.value)}
                      />
                    ) : (
                      <p className="font-medium">{user.location || 'Not specified'}</p>
                    )}
                  </div>
                  
                  <div className="md:col-span-2">
                    <Label htmlFor="bio">Bio</Label>
                    {isEditing ? (
                      <Textarea
                        id="bio"
                        value={user.bio || ''}
                        onChange={(e) => handleChange('bio', e.target.value)}
                        rows={4}
                      />
                    ) : (
                      <p className="font-medium">{user.bio || 'No bio provided'}</p>
                    )}
                  </div>
                </div>
                
                {isEditing && (
                  <div className="flex justify-end">
                    <Button type="submit">
                      <Save className="mr-2 h-4 w-4" />
                      Save Changes
                    </Button>
                  </div>
                )}
              </form>
            </CardContent>
          </Card>

          {/* Privacy Settings */}
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Privacy Settings</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium">Private Profile</h3>
                    <p className="text-sm text-muted-foreground">
                      Hide your profile from non-family members
                    </p>
                  </div>
                  <Switch
                    checked={user.isPrivate}
                    onCheckedChange={(checked: boolean) => handleChange('isPrivate', checked)}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium">Two-Factor Authentication</h3>
                    <p className="text-sm text-muted-foreground">
                      Add an extra layer of security to your account
                    </p>
                  </div>
                  <Switch
                    checked={user.twoFactorEnabled}
                    onCheckedChange={(checked: boolean) => handleChange('twoFactorEnabled', checked)}
                  />
                </div>
                
                <div className="pt-4 border-t">
                  <Button variant="outline">
                    <Lock className="mr-2 h-4 w-4" />
                    Change Password
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}