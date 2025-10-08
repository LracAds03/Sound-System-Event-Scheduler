import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Switch } from './ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Shield, BarChart3, Calendar, Package, Users, Settings, LogOut, Save, User, Bell, Lock, Globe, MessageCircle } from 'lucide-react';

interface AdminSettingsProps {
  navigate: (path: string) => void;
  onLogout: () => void;
}

export function AdminSettings({ navigate, onLogout }: AdminSettingsProps) {
  const [profileData, setProfileData] = useState({
    name: 'Admin User',
    email: 'admin@soundeventpro.com',
    phone: '+1 (555) 123-4567',
    bio: 'Platform administrator with full system access.'
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const [platformSettings, setPlatformSettings] = useState({
    siteName: 'SoundEvent Pro',
    supportEmail: 'support@soundeventpro.com',
    maintenanceMode: false,
    allowRegistrations: true,
    requireEmailVerification: true,
    maxBookingsPerUser: 10
  });

  const [notifications, setNotifications] = useState({
    emailBookings: true,
    emailPayments: true,
    emailSystemAlerts: true,
    smsBookings: false,
    smsPayments: true,
    pushNotifications: true
  });

  const handleSaveProfile = () => {
    // Mock save - in real app would update backend
    alert('Profile updated successfully!');
  };

  const handleChangePassword = () => {
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      alert('New passwords do not match');
      return;
    }
    // Mock password change
    alert('Password changed successfully!');
    setPasswordData({
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    });
  };

  const handleSavePlatformSettings = () => {
    // Mock save
    alert('Platform settings updated successfully!');
  };

  const handleSaveNotifications = () => {
    // Mock save
    alert('Notification preferences updated successfully!');
  };

  const Sidebar = () => (
    <div className="w-64 bg-gradient-to-b from-slate-800/50 to-slate-900/50 border-r border-purple-500/20 backdrop-blur-md">
      <div className="p-6">
        <div className="flex items-center space-x-2 mb-8">
          <Shield className="w-6 h-6 text-purple-400" />
          <span className="text-lg font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Admin Portal
          </span>
        </div>
        
        <nav className="space-y-2">
          <Button
            variant="ghost"
            onClick={() => navigate('/admin/dashboard')}
            className="w-full justify-start text-white transition-all duration-200 hover:bg-purple-500/20 hover:border hover:border-purple-400/20"
          >
            <BarChart3 className="w-4 h-4 mr-2" />
            Dashboard
          </Button>
          <Button
            variant="ghost"
            onClick={() => navigate('/admin/bookings')}
            className="w-full justify-start text-white transition-all duration-200 hover:bg-purple-500/20 hover:border hover:border-purple-400/20"
          >
            <Calendar className="w-4 h-4 mr-2" />
            Bookings
          </Button>
          <Button
            variant="ghost"
            onClick={() => navigate('/admin/services')}
            className="w-full justify-start text-white transition-all duration-200 hover:bg-purple-500/20 hover:border hover:border-purple-400/20"
          >
            <Package className="w-4 h-4 mr-2" />
            Services
          </Button>
          <Button
            variant="ghost"
            onClick={() => navigate('/admin/users')}
            className="w-full justify-start text-white transition-all duration-200 hover:bg-purple-500/20 hover:border hover:border-purple-400/20"
          >
            <Users className="w-4 h-4 mr-2" />
            Users
          </Button>
          <Button
            variant="ghost"
            onClick={() => navigate('/admin/messages')}
            className="w-full justify-start text-white transition-all duration-200 hover:bg-purple-500/20 hover:border hover:border-purple-400/20"
          >
            <MessageCircle className="w-4 h-4 mr-2" />
            Messages
          </Button>
          <Button
            variant="ghost"
            className="w-full justify-start text-white transition-all duration-200 bg-purple-500/30 hover:bg-purple-500/40 border border-purple-400/30"
          >
            <Settings className="w-4 h-4 mr-2" />
            Settings
          </Button>
        </nav>
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-purple-500/20">
        <Button
          onClick={onLogout}
          variant="outline"
          className="w-full border-purple-500/50 text-purple-400 hover:bg-purple-500/10"
        >
          <LogOut className="w-4 h-4 mr-2" />
          Logout
        </Button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex">
      <Sidebar />
      <main className="flex-1 p-8">
        <div className="space-y-6">
          {/* Header */}
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Settings</h1>
            <p className="text-slate-400">Manage your profile and platform settings</p>
          </div>
          
          {/* Settings Tabs */}
          <Tabs defaultValue="profile" className="space-y-6">
            <TabsList className="bg-slate-800/50 border-purple-500/20">
              <TabsTrigger value="profile" className="data-[state=active]:bg-purple-500/20 data-[state=active]:text-purple-300">
                <User className="w-4 h-4 mr-2" />
                Profile
              </TabsTrigger>
              <TabsTrigger value="security" className="data-[state=active]:bg-purple-500/20 data-[state=active]:text-purple-300">
                <Lock className="w-4 h-4 mr-2" />
                Security
              </TabsTrigger>
              <TabsTrigger value="platform" className="data-[state=active]:bg-purple-500/20 data-[state=active]:text-purple-300">
                <Globe className="w-4 h-4 mr-2" />
                Platform
              </TabsTrigger>
              <TabsTrigger value="notifications" className="data-[state=active]:bg-purple-500/20 data-[state=active]:text-purple-300">
                <Bell className="w-4 h-4 mr-2" />
                Notifications
              </TabsTrigger>
            </TabsList>

            {/* Profile Tab */}
            <TabsContent value="profile" className="space-y-6">
              <Card className="bg-gradient-to-b from-slate-800/50 to-slate-900/50 border-purple-500/20">
                <CardHeader>
                  <CardTitle className="text-white">Profile Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="name" className="text-white">Full Name</Label>
                      <Input
                        id="name"
                        value={profileData.name}
                        onChange={(e) => setProfileData({...profileData, name: e.target.value})}
                        className="bg-slate-700 border-purple-500/20 text-white"
                      />
                    </div>
                    <div>
                      <Label htmlFor="email" className="text-white">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        value={profileData.email}
                        onChange={(e) => setProfileData({...profileData, email: e.target.value})}
                        className="bg-slate-700 border-purple-500/20 text-white"
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone" className="text-white">Phone</Label>
                      <Input
                        id="phone"
                        value={profileData.phone}
                        onChange={(e) => setProfileData({...profileData, phone: e.target.value})}
                        className="bg-slate-700 border-purple-500/20 text-white"
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="bio" className="text-white">Bio</Label>
                    <Textarea
                      id="bio"
                      value={profileData.bio}
                      onChange={(e) => setProfileData({...profileData, bio: e.target.value})}
                      className="bg-slate-700 border-purple-500/20 text-white"
                      rows={3}
                    />
                  </div>
                  <Button 
                    onClick={handleSaveProfile}
                    className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 border-0"
                  >
                    <Save className="w-4 h-4 mr-2" />
                    Save Profile
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Security Tab */}
            <TabsContent value="security" className="space-y-6">
              <Card className="bg-gradient-to-b from-slate-800/50 to-slate-900/50 border-purple-500/20">
                <CardHeader>
                  <CardTitle className="text-white">Change Password</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <Label htmlFor="currentPassword" className="text-white">Current Password</Label>
                    <Input
                      id="currentPassword"
                      type="password"
                      value={passwordData.currentPassword}
                      onChange={(e) => setPasswordData({...passwordData, currentPassword: e.target.value})}
                      className="bg-slate-700 border-purple-500/20 text-white"
                    />
                  </div>
                  <div>
                    <Label htmlFor="newPassword" className="text-white">New Password</Label>
                    <Input
                      id="newPassword"
                      type="password"
                      value={passwordData.newPassword}
                      onChange={(e) => setPasswordData({...passwordData, newPassword: e.target.value})}
                      className="bg-slate-700 border-purple-500/20 text-white"
                    />
                  </div>
                  <div>
                    <Label htmlFor="confirmPassword" className="text-white">Confirm New Password</Label>
                    <Input
                      id="confirmPassword"
                      type="password"
                      value={passwordData.confirmPassword}
                      onChange={(e) => setPasswordData({...passwordData, confirmPassword: e.target.value})}
                      className="bg-slate-700 border-purple-500/20 text-white"
                    />
                  </div>
                  <Button 
                    onClick={handleChangePassword}
                    className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 border-0"
                  >
                    <Lock className="w-4 h-4 mr-2" />
                    Change Password
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-b from-slate-800/50 to-slate-900/50 border-purple-500/20">
                <CardHeader>
                  <CardTitle className="text-white">Two-Factor Authentication</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white">Enable 2FA</p>
                      <p className="text-sm text-slate-400">Add an extra layer of security to your account</p>
                    </div>
                    <Switch />
                  </div>
                  <Button 
                    variant="outline"
                    className="border-purple-500/50 text-purple-400 hover:bg-purple-500/10"
                  >
                    Configure 2FA
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Platform Tab */}
            <TabsContent value="platform" className="space-y-6">
              <Card className="bg-gradient-to-b from-slate-800/50 to-slate-900/50 border-purple-500/20">
                <CardHeader>
                  <CardTitle className="text-white">Platform Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="siteName" className="text-white">Site Name</Label>
                      <Input
                        id="siteName"
                        value={platformSettings.siteName}
                        onChange={(e) => setPlatformSettings({...platformSettings, siteName: e.target.value})}
                        className="bg-slate-700 border-purple-500/20 text-white"
                      />
                    </div>
                    <div>
                      <Label htmlFor="supportEmail" className="text-white">Support Email</Label>
                      <Input
                        id="supportEmail"
                        type="email"
                        value={platformSettings.supportEmail}
                        onChange={(e) => setPlatformSettings({...platformSettings, supportEmail: e.target.value})}
                        className="bg-slate-700 border-purple-500/20 text-white"
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-white">Maintenance Mode</p>
                        <p className="text-sm text-slate-400">Temporarily disable public access</p>
                      </div>
                      <Switch 
                        checked={platformSettings.maintenanceMode}
                        onCheckedChange={(checked) => setPlatformSettings({...platformSettings, maintenanceMode: checked})}
                      />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-white">Allow Registrations</p>
                        <p className="text-sm text-slate-400">Allow new users to register</p>
                      </div>
                      <Switch 
                        checked={platformSettings.allowRegistrations}
                        onCheckedChange={(checked) => setPlatformSettings({...platformSettings, allowRegistrations: checked})}
                      />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-white">Require Email Verification</p>
                        <p className="text-sm text-slate-400">Users must verify email before booking</p>
                      </div>
                      <Switch 
                        checked={platformSettings.requireEmailVerification}
                        onCheckedChange={(checked) => setPlatformSettings({...platformSettings, requireEmailVerification: checked})}
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="maxBookings" className="text-white">Max Bookings Per User</Label>
                    <Input
                      id="maxBookings"
                      type="number"
                      value={platformSettings.maxBookingsPerUser}
                      onChange={(e) => setPlatformSettings({...platformSettings, maxBookingsPerUser: parseInt(e.target.value)})}
                      className="bg-slate-700 border-purple-500/20 text-white max-w-32"
                    />
                  </div>

                  <Button 
                    onClick={handleSavePlatformSettings}
                    className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 border-0"
                  >
                    <Save className="w-4 h-4 mr-2" />
                    Save Platform Settings
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Notifications Tab */}
            <TabsContent value="notifications" className="space-y-6">
              <Card className="bg-gradient-to-b from-slate-800/50 to-slate-900/50 border-purple-500/20">
                <CardHeader>
                  <CardTitle className="text-white">Notification Preferences</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h3 className="text-lg font-medium text-white mb-4">Email Notifications</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-white">New Bookings</p>
                          <p className="text-sm text-slate-400">Get notified when users make new bookings</p>
                        </div>
                        <Switch 
                          checked={notifications.emailBookings}
                          onCheckedChange={(checked) => setNotifications({...notifications, emailBookings: checked})}
                        />
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-white">Payment Updates</p>
                          <p className="text-sm text-slate-400">Get notified about payment status changes</p>
                        </div>
                        <Switch 
                          checked={notifications.emailPayments}
                          onCheckedChange={(checked) => setNotifications({...notifications, emailPayments: checked})}
                        />
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-white">System Alerts</p>
                          <p className="text-sm text-slate-400">Get notified about system issues</p>
                        </div>
                        <Switch 
                          checked={notifications.emailSystemAlerts}
                          onCheckedChange={(checked) => setNotifications({...notifications, emailSystemAlerts: checked})}
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-medium text-white mb-4">SMS Notifications</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-white">Booking Alerts</p>
                          <p className="text-sm text-slate-400">SMS alerts for urgent booking updates</p>
                        </div>
                        <Switch 
                          checked={notifications.smsBookings}
                          onCheckedChange={(checked) => setNotifications({...notifications, smsBookings: checked})}
                        />
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-white">Payment Alerts</p>
                          <p className="text-sm text-slate-400">SMS alerts for payment issues</p>
                        </div>
                        <Switch 
                          checked={notifications.smsPayments}
                          onCheckedChange={(checked) => setNotifications({...notifications, smsPayments: checked})}
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-medium text-white mb-4">Push Notifications</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-white">Browser Notifications</p>
                          <p className="text-sm text-slate-400">Show notifications in your browser</p>
                        </div>
                        <Switch 
                          checked={notifications.pushNotifications}
                          onCheckedChange={(checked) => setNotifications({...notifications, pushNotifications: checked})}
                        />
                      </div>
                    </div>
                  </div>

                  <Button 
                    onClick={handleSaveNotifications}
                    className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 border-0"
                  >
                    <Save className="w-4 h-4 mr-2" />
                    Save Notification Settings
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
}