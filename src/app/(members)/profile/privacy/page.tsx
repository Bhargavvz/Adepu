'use client';

import { useState } from 'react';
import { User } from '@/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { Lock, ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';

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

export default function PrivacySettingsPage() {
  const router = useRouter();
  const [user, setUser] = useState<User>(mockUser);

  const handleChange = (field: keyof User, value: string | boolean | number) => {
    setUser(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    // In a real app, this would call an API to update the user
    console.log('Updating privacy settings:', user);
    alert('Privacy settings updated successfully!');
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
        <h1 className="text-4xl font-bold mb-2">Privacy Settings</h1>
        <p className="text-muted-foreground">
          Control who can see your information
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Profile Visibility</CardTitle>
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
                    <h3 className="font-medium">Hide Email</h3>
                    <p className="text-sm text-muted-foreground">
                      Don&apos;t display your email address on your profile
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium">Hide Location</h3>
                    <p className="text-sm text-muted-foreground">
                      Don&apos;t display your location on your profile
                    </p>
                  </div>
                  <Switch />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium">Hide Family Tree Details</h3>
                    <p className="text-sm text-muted-foreground">
                      Restrict access to detailed family tree information
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Content Privacy</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <h3 className="font-medium mb-2">Media Visibility</h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    Control who can view your uploaded photos and videos
                  </p>
                  <Select defaultValue="family">
                    <SelectTrigger className="w-64">
                      <SelectValue placeholder="Select visibility" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="public">Public</SelectItem>
                      <SelectItem value="family">Family Only</SelectItem>
                      <SelectItem value="private">Private</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <h3 className="font-medium mb-2">Blog Post Visibility</h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    Control who can read your blog posts
                  </p>
                  <Select defaultValue="family">
                    <SelectTrigger className="w-64">
                      <SelectValue placeholder="Select visibility" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="public">Public</SelectItem>
                      <SelectItem value="family">Family Only</SelectItem>
                      <SelectItem value="private">Private</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <h3 className="font-medium mb-2">Recipe Visibility</h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    Control who can view your recipes
                  </p>
                  <Select defaultValue="family">
                    <SelectTrigger className="w-64">
                      <SelectValue placeholder="Select visibility" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="public">Public</SelectItem>
                      <SelectItem value="family">Family Only</SelectItem>
                      <SelectItem value="private">Private</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div>
          <Card>
            <CardHeader>
              <CardTitle>Security</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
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
                
                <div>
                  <Button variant="outline" className="w-full">
                    <Lock className="mr-2 h-4 w-4" />
                    Change Password
                  </Button>
                </div>
                
                <div>
                  <Button variant="outline" className="w-full">
                    <Lock className="mr-2 h-4 w-4" />
                    Manage Sessions
                  </Button>
                </div>
                
                <div>
                  <Button variant="destructive" className="w-full">
                    Deactivate Account
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      
      <div className="mt-8 flex justify-end">
        <Button onClick={handleSave}>
          Save Changes
        </Button>
      </div>
    </div>
  );
}