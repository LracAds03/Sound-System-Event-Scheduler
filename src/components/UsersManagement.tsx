import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Shield, BarChart3, Calendar, Package, Users, Settings, LogOut, Plus, Edit, Trash, UserCheck, UserX, MessageCircle } from 'lucide-react';
import { apiCall } from '../utils/supabase/client';

interface UsersManagementProps {
  navigate: (path: string) => void;
  onLogout: () => void;
}

export function UsersManagement({ navigate, onLogout }: UsersManagementProps) {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<any>(null);
  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    role: 'customer',
    status: 'active',
    password: ''
  });

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      setLoading(true);
      const response = await apiCall('/users');
      setUsers(response.users || []);
    } catch (error) {
      console.error('Error loading users:', error);
    } finally {
      setLoading(false);
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'admin':
        return 'bg-purple-500/20 text-purple-400 border-purple-500/20';
      case 'customer':
        return 'bg-blue-500/20 text-blue-400 border-blue-500/20';
      default:
        return 'bg-slate-500/20 text-slate-400 border-slate-500/20';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-500/20 text-green-400 border-green-500/20';
      case 'suspended':
        return 'bg-red-500/20 text-red-400 border-red-500/20';
      case 'pending':
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/20';
      default:
        return 'bg-slate-500/20 text-slate-400 border-slate-500/20';
    }
  };

  const handleAddUser = () => {
    const user = {
      ...newUser,
      id: Date.now(),
      joinDate: new Date().toISOString().split('T')[0],
      lastLogin: 'Never',
      bookings: 0
    };
    setUsers([...users, user]);
    setNewUser({
      name: '',
      email: '',
      role: 'customer',
      status: 'active',
      password: ''
    });
    setIsAddDialogOpen(false);
  };

  const handleEditUser = (user: any) => {
    setEditingUser(user);
  };

  const handleUpdateUser = () => {
    setUsers(users.map(u => u.id === editingUser.id ? editingUser : u));
    setEditingUser(null);
  };

  const handleDeleteUser = (id: number) => {
    setUsers(users.filter(u => u.id !== id));
  };

  const handleToggleUserStatus = (id: number) => {
    setUsers(users.map(u => 
      u.id === id 
        ? { ...u, status: u.status === 'active' ? 'suspended' : 'active' }
        : u
    ));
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
            className="w-full justify-start text-white transition-all duration-200 bg-purple-500/30 hover:bg-purple-500/40 border border-purple-400/30"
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
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">Users Management</h1>
              <p className="text-slate-400">Manage platform users and their permissions</p>
            </div>
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 border-0">
                  <Plus className="w-4 h-4 mr-2" />
                  Add User
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-slate-800 border-purple-500/20">
                <DialogHeader>
                  <DialogTitle className="text-white">Add New User</DialogTitle>
                  <DialogDescription className="text-slate-400">
                    Create a new user account
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="userName" className="text-white">Full Name</Label>
                    <Input
                      id="userName"
                      value={newUser.name}
                      onChange={(e) => setNewUser({...newUser, name: e.target.value})}
                      className="bg-slate-700 border-purple-500/20 text-white"
                    />
                  </div>
                  <div>
                    <Label htmlFor="userEmail" className="text-white">Email</Label>
                    <Input
                      id="userEmail"
                      type="email"
                      value={newUser.email}
                      onChange={(e) => setNewUser({...newUser, email: e.target.value})}
                      className="bg-slate-700 border-purple-500/20 text-white"
                    />
                  </div>
                  <div>
                    <Label htmlFor="userPassword" className="text-white">Password</Label>
                    <Input
                      id="userPassword"
                      type="password"
                      value={newUser.password}
                      onChange={(e) => setNewUser({...newUser, password: e.target.value})}
                      className="bg-slate-700 border-purple-500/20 text-white"
                    />
                  </div>
                  <div>
                    <Label htmlFor="userRole" className="text-white">Role</Label>
                    <Select value={newUser.role} onValueChange={(value) => setNewUser({...newUser, role: value})}>
                      <SelectTrigger className="bg-slate-700 border-purple-500/20 text-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-slate-700 border-purple-500/20">
                        <SelectItem value="customer">Customer</SelectItem>
                        <SelectItem value="admin">Admin</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <DialogFooter>
                  <Button 
                    onClick={handleAddUser}
                    className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 border-0"
                  >
                    Add User
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>

          {/* Stats */}
          <div className="grid md:grid-cols-4 gap-6">
            <Card className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 border-purple-500/20">
              <CardContent className="p-6">
                <div className="text-2xl font-bold text-white">{users.length}</div>
                <p className="text-purple-300">Total Users</p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-green-600/20 to-blue-600/20 border-green-500/20">
              <CardContent className="p-6">
                <div className="text-2xl font-bold text-white">{users.filter(u => u.status === 'active').length}</div>
                <p className="text-green-300">Active Users</p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-blue-600/20 to-purple-600/20 border-blue-500/20">
              <CardContent className="p-6">
                <div className="text-2xl font-bold text-white">{users.filter(u => u.role === 'admin').length}</div>
                <p className="text-blue-300">Admins</p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-orange-600/20 to-red-600/20 border-orange-500/20">
              <CardContent className="p-6">
                <div className="text-2xl font-bold text-white">{users.filter(u => u.status === 'suspended').length}</div>
                <p className="text-orange-300">Suspended</p>
              </CardContent>
            </Card>
          </div>
          
          {/* Users Table */}
          <Card className="bg-gradient-to-b from-slate-800/50 to-slate-900/50 border-purple-500/20">
            <CardHeader>
              <CardTitle className="text-white">All Users ({users.length})</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow className="border-purple-500/20">
                    <TableHead className="text-purple-400">Name</TableHead>
                    <TableHead className="text-purple-400">Email</TableHead>
                    <TableHead className="text-purple-400">Role</TableHead>
                    <TableHead className="text-purple-400">Status</TableHead>
                    <TableHead className="text-purple-400">Join Date</TableHead>
                    <TableHead className="text-purple-400">Bookings</TableHead>
                    <TableHead className="text-purple-400">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {users.map((user) => (
                    <TableRow key={user.id} className="border-purple-500/20">
                      <TableCell className="text-white">
                        <div>
                          <p className="font-medium">{user.name}</p>
                          <p className="text-xs text-slate-500">Last login: {user.lastLogin}</p>
                        </div>
                      </TableCell>
                      <TableCell className="text-slate-300">{user.email}</TableCell>
                      <TableCell>
                        <Badge className={getRoleColor(user.role)}>
                          {user.role}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge className={getStatusColor(user.status)}>
                          {user.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-slate-300">{user.joinDate}</TableCell>
                      <TableCell className="text-slate-300">{user.bookings}</TableCell>
                      <TableCell>
                        <div className="flex space-x-2">
                          <Button 
                            size="sm" 
                            variant="outline" 
                            onClick={() => handleToggleUserStatus(user.id)}
                            className={user.status === 'active' 
                              ? "border-orange-500/50 text-orange-400 hover:bg-orange-500/10"
                              : "border-green-500/50 text-green-400 hover:bg-green-500/10"
                            }
                          >
                            {user.status === 'active' ? <UserX className="w-3 h-3" /> : <UserCheck className="w-3 h-3" />}
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline" 
                            onClick={() => handleEditUser(user)}
                            className="border-purple-500/50 text-purple-400 hover:bg-purple-500/10"
                          >
                            <Edit className="w-3 h-3" />
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline" 
                            onClick={() => handleDeleteUser(user.id)}
                            className="border-red-500/50 text-red-400 hover:bg-red-500/10"
                          >
                            <Trash className="w-3 h-3" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Edit Dialog */}
          {editingUser && (
            <Dialog open={!!editingUser} onOpenChange={() => setEditingUser(null)}>
              <DialogContent className="bg-slate-800 border-purple-500/20">
                <DialogHeader>
                  <DialogTitle className="text-white">Edit User</DialogTitle>
                  <DialogDescription className="text-slate-400">
                    Update user information and permissions
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="editUserName" className="text-white">Full Name</Label>
                    <Input
                      id="editUserName"
                      value={editingUser.name}
                      onChange={(e) => setEditingUser({...editingUser, name: e.target.value})}
                      className="bg-slate-700 border-purple-500/20 text-white"
                    />
                  </div>
                  <div>
                    <Label htmlFor="editUserEmail" className="text-white">Email</Label>
                    <Input
                      id="editUserEmail"
                      type="email"
                      value={editingUser.email}
                      onChange={(e) => setEditingUser({...editingUser, email: e.target.value})}
                      className="bg-slate-700 border-purple-500/20 text-white"
                    />
                  </div>
                  <div>
                    <Label htmlFor="editUserRole" className="text-white">Role</Label>
                    <Select value={editingUser.role} onValueChange={(value) => setEditingUser({...editingUser, role: value})}>
                      <SelectTrigger className="bg-slate-700 border-purple-500/20 text-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-slate-700 border-purple-500/20">
                        <SelectItem value="customer">Customer</SelectItem>
                        <SelectItem value="admin">Admin</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="editUserStatus" className="text-white">Status</Label>
                    <Select value={editingUser.status} onValueChange={(value) => setEditingUser({...editingUser, status: value})}>
                      <SelectTrigger className="bg-slate-700 border-purple-500/20 text-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-slate-700 border-purple-500/20">
                        <SelectItem value="active">Active</SelectItem>
                        <SelectItem value="suspended">Suspended</SelectItem>
                        <SelectItem value="pending">Pending</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <DialogFooter>
                  <Button 
                    onClick={handleUpdateUser}
                    className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 border-0"
                  >
                    Update User
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          )}
        </div>
      </main>
    </div>
  );
}