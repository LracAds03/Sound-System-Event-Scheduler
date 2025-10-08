import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from './ui/alert-dialog';
import { Shield, BarChart3, Calendar, Package, Users, Settings, LogOut, MessageCircle } from 'lucide-react';

interface AdminDashboardProps {
  navigate: (path: string) => void;
  onLogout: () => void;
}

export function AdminDashboard({ navigate, onLogout }: AdminDashboardProps) {
  const [logoutDialogOpen, setLogoutDialogOpen] = useState(false);

  const handleLogout = () => {
    setLogoutDialogOpen(false);
    onLogout();
  };
  const stats = [
    {
      title: 'Total Bookings',
      value: '247',
      change: '+12%',
      icon: <Calendar className="w-6 h-6" />,
      color: 'from-purple-600/20 to-pink-600/20 border-purple-500/20'
    },
    {
      title: 'Active Services',
      value: '8',
      change: '+2',
      icon: <Package className="w-6 h-6" />,
      color: 'from-blue-600/20 to-purple-600/20 border-blue-500/20'
    },
    {
      title: 'Registered Users',
      value: '1,432',
      change: '+89',
      icon: <Users className="w-6 h-6" />,
      color: 'from-pink-600/20 to-purple-600/20 border-pink-500/20'
    },
    {
      title: 'Revenue This Month',
      value: '$24,890',
      change: '+18%',
      icon: <BarChart3 className="w-6 h-6" />,
      color: 'from-green-600/20 to-blue-600/20 border-green-500/20'
    }
  ];

  const recentBookings = [
    { id: 1, event: 'Wedding Reception', client: 'Sarah Johnson', date: '2024-02-15', status: 'confirmed' },
    { id: 2, event: 'Corporate Event', client: 'Tech Corp Inc.', date: '2024-02-18', status: 'pending' },
    { id: 3, event: 'Birthday Party', client: 'Mike Davis', date: '2024-02-20', status: 'confirmed' },
    { id: 4, event: 'Concert', client: 'Local Band', date: '2024-02-25', status: 'pending' }
  ];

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
            className="w-full justify-start text-white transition-all duration-200 bg-purple-500/30 hover:bg-purple-500/40 border border-purple-400/30"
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
            onClick={() => navigate('/admin/settings')}
            className="w-full justify-start text-white transition-all duration-200 hover:bg-purple-500/20 hover:border hover:border-purple-400/20"
          >
            <Settings className="w-4 h-4 mr-2" />
            Settings
          </Button>
        </nav>
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-purple-500/20">
        <Button
          onClick={() => setLogoutDialogOpen(true)}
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
            <h1 className="text-3xl font-bold text-white mb-2">Admin Dashboard</h1>
            <p className="text-slate-400">Monitor your sound event platform performance</p>
          </div>
          
          {/* Stats Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <Card key={index} className={`bg-gradient-to-br ${stat.color}`}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-white">{stat.title}</CardTitle>
                  <div className="text-purple-400">{stat.icon}</div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-white">{stat.value}</div>
                  <p className="text-xs text-green-400">
                    {stat.change} from last month
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Recent Activity */}
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Recent Bookings */}
            <Card className="bg-gradient-to-b from-slate-800/50 to-slate-900/50 border-purple-500/20">
              <CardHeader>
                <CardTitle className="text-white">Recent Bookings</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recentBookings.map((booking) => (
                    <div key={booking.id} className="flex items-center justify-between p-3 bg-slate-800/30 rounded-lg">
                      <div>
                        <p className="font-medium text-white">{booking.event}</p>
                        <p className="text-sm text-slate-400">{booking.client}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-slate-300">{booking.date}</p>
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          booking.status === 'confirmed' 
                            ? 'bg-green-500/20 text-green-400' 
                            : 'bg-yellow-500/20 text-yellow-400'
                        }`}>
                          {booking.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
                <Button 
                  onClick={() => navigate('/admin/bookings')}
                  variant="outline" 
                  className="w-full mt-4 border-purple-500/50 text-purple-400 hover:bg-purple-500/10"
                >
                  View All Bookings
                </Button>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="bg-gradient-to-b from-slate-800/50 to-slate-900/50 border-purple-500/20">
              <CardHeader>
                <CardTitle className="text-white">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button 
                  onClick={() => navigate('/admin/bookings')}
                  className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 border-0"
                >
                  <Calendar className="w-4 h-4 mr-2" />
                  Manage Bookings
                </Button>
                <Button 
                  onClick={() => navigate('/admin/services')}
                  variant="outline"
                  className="w-full border-purple-500/50 text-purple-400 hover:bg-purple-500/10"
                >
                  <Package className="w-4 h-4 mr-2" />
                  Add New Service
                </Button>
                <Button 
                  onClick={() => navigate('/admin/users')}
                  variant="outline"
                  className="w-full border-purple-500/50 text-purple-400 hover:bg-purple-500/10"
                >
                  <Users className="w-4 h-4 mr-2" />
                  View All Users
                </Button>
                <Button 
                  onClick={() => navigate('/admin/settings')}
                  variant="outline"
                  className="w-full border-purple-500/50 text-purple-400 hover:bg-purple-500/10"
                >
                  <Settings className="w-4 h-4 mr-2" />
                  Platform Settings
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* System Status */}
          <Card className="bg-gradient-to-b from-slate-800/50 to-slate-900/50 border-purple-500/20">
            <CardHeader>
              <CardTitle className="text-white">System Status</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-3 h-3 bg-green-400 rounded-full mx-auto mb-2"></div>
                  <p className="text-sm text-white">API Status</p>
                  <p className="text-xs text-green-400">Operational</p>
                </div>
                <div className="text-center">
                  <div className="w-3 h-3 bg-green-400 rounded-full mx-auto mb-2"></div>
                  <p className="text-sm text-white">Database</p>
                  <p className="text-xs text-green-400">Healthy</p>
                </div>
                <div className="text-center">
                  <div className="w-3 h-3 bg-yellow-400 rounded-full mx-auto mb-2"></div>
                  <p className="text-sm text-white">Payments</p>
                  <p className="text-xs text-yellow-400">Maintenance</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      {/* Logout Confirmation Dialog */}
      <AlertDialog open={logoutDialogOpen} onOpenChange={setLogoutDialogOpen}>
        <AlertDialogContent className="bg-slate-800 border-purple-500/30">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-white">Are you sure you want to logout?</AlertDialogTitle>
            <AlertDialogDescription className="text-slate-300">
              You will be redirected to the home page and will need to login again to access the admin panel.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="bg-slate-700 text-white hover:bg-slate-600">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction 
              onClick={handleLogout}
              className="bg-purple-600 hover:bg-purple-700 text-white"
            >
              Yes, Logout
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}