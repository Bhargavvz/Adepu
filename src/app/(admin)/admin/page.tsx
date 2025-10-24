'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Users, 
  Image, 
  Calendar, 
  MessageSquare, 
  BookOpen, 
  ChefHat, 
  Shield, 
  BarChart3,
  UserPlus,
  AlertTriangle
} from 'lucide-react';
import Link from 'next/link';

export default function AdminDashboard() {
  const stats = [
    { title: 'Total Users', value: '142', icon: Users, change: '+12%' },
    { title: 'Media Items', value: '1,248', icon: Image, change: '+42%' },
    { title: 'Events', value: '24', icon: Calendar, change: '+3%' },
    { title: 'Forum Posts', value: '1,832', icon: MessageSquare, change: '+18%' },
  ];

  const quickActions = [
    { title: 'Manage Users', icon: UserPlus, href: '/admin/users' },
    { title: 'Content Moderation', icon: Shield, href: '/admin/moderation' },
    { title: 'View Reports', icon: BarChart3, href: '/admin/reports' },
  ];

  const recentActivity = [
    { 
      id: '1', 
      action: 'New user registered', 
      target: 'Robert Johnson', 
      time: '2 minutes ago' 
    },
    { 
      id: '2', 
      action: 'Media uploaded', 
      target: 'Family Reunion 2024 album', 
      time: '15 minutes ago' 
    },
    { 
      id: '3', 
      action: 'Blog post published', 
      target: 'Traditional Recipes', 
      time: '1 hour ago' 
    },
    { 
      id: '4', 
      action: 'Event created', 
      target: 'Annual Family Picnic', 
      time: '3 hours ago' 
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Admin Dashboard</h1>
        <p className="text-muted-foreground">
          Manage your family heritage website
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {stat.title}
              </CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">
                {stat.change} from last month
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Quick Actions */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {quickActions.map((action, index) => (
                  <Button 
                    key={index} 
                    variant="outline" 
                    className="w-full justify-start"
                    asChild
                  >
                    <Link href={action.href}>
                      <action.icon className="mr-2 h-4 w-4" />
                      {action.title}
                    </Link>
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* System Status */}
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>System Status</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Website</span>
                  <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800">
                    Operational
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Database</span>
                  <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800">
                    Operational
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">File Storage</span>
                  <span className="inline-flex items-center rounded-full bg-yellow-100 px-2.5 py-0.5 text-xs font-medium text-yellow-800">
                    85% Full
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-start gap-3">
                    <div className="mt-1 h-2 w-2 rounded-full bg-primary flex-shrink-0"></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">
                        {activity.action} <span className="font-normal text-muted-foreground">→</span> {activity.target}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {activity.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Content Overview */}
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Content Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-muted rounded-lg">
                  <BookOpen className="h-6 w-6 mx-auto text-muted-foreground" />
                  <p className="mt-2 text-lg font-bold">24</p>
                  <p className="text-xs text-muted-foreground">Blog Posts</p>
                </div>
                <div className="text-center p-4 bg-muted rounded-lg">
                  {/* eslint-disable-next-line jsx-a11y/alt-text */}
                  <Image className="h-6 w-6 mx-auto text-muted-foreground" />
                  <p className="mt-2 text-lg font-bold">42</p>
                  <p className="text-xs text-muted-foreground">Albums</p>
                </div>
                <div className="text-center p-4 bg-muted rounded-lg">
                  <ChefHat className="h-6 w-6 mx-auto text-muted-foreground" />
                  <p className="mt-2 text-lg font-bold">18</p>
                  <p className="text-xs text-muted-foreground">Recipes</p>
                </div>
                <div className="text-center p-4 bg-muted rounded-lg">
                  <AlertTriangle className="h-6 w-6 mx-auto text-muted-foreground" />
                  <p className="mt-2 text-lg font-bold">3</p>
                  <p className="text-xs text-muted-foreground">Reports</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}