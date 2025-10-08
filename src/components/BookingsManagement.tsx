import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from './ui/alert-dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Shield, BarChart3, Calendar, Package, Users, Settings, LogOut, Plus, Edit, Trash, Eye, MessageCircle, CheckCircle } from 'lucide-react';
import { apiCall } from '../utils/supabase/client';

interface BookingsManagementProps {
  navigate: (path: string) => void;
  onLogout: () => void;
}

export function BookingsManagement({ navigate, onLogout }: BookingsManagementProps) {
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [logoutDialogOpen, setLogoutDialogOpen] = useState(false);
  
  const handleLogout = () => {
    setLogoutDialogOpen(false);
    onLogout();
  };
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [editingBooking, setEditingBooking] = useState<any>(null);
  const [newBooking, setNewBooking] = useState({
    eventName: '',
    client: '',
    email: '',
    date: '',
    status: 'pending',
    service: '',
    price: ''
  });

  useEffect(() => {
    loadBookings();
  }, []);

  const loadBookings = async () => {
    try {
      setLoading(true);
      const response = await apiCall('/bookings');
      setBookings(response.bookings || []);
    } catch (error) {
      console.error('Error loading bookings:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-500/20 text-green-400 border-green-500/20';
      case 'pending':
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/20';
      case 'cancelled':
        return 'bg-red-500/20 text-red-400 border-red-500/20';
      default:
        return 'bg-slate-500/20 text-slate-400 border-slate-500/20';
    }
  };

  const handleAddBooking = async () => {
    try {
      const response = await apiCall('/bookings', {
        method: 'POST',
        body: JSON.stringify({
          ...newBooking,
          userId: 'admin_created'
        }),
      });

      if (response.booking) {
        setBookings([...bookings, response.booking]);
        setNewBooking({
          eventName: '',
          client: '',
          email: '',
          date: '',
          status: 'pending',
          service: '',
          price: ''
        });
        setIsAddDialogOpen(false);
      }
    } catch (error) {
      console.error('Error creating booking:', error);
      alert('Failed to create booking. Please try again.');
    }
  };

  const handleEditBooking = (booking: any) => {
    setEditingBooking({ ...booking });
  };

  const handleUpdateBooking = async () => {
    try {
      const response = await apiCall(`/bookings/${editingBooking.id}`, {
        method: 'PUT',
        body: JSON.stringify(editingBooking),
      });

      if (response.booking) {
        setBookings(bookings.map(b => b.id === editingBooking.id ? response.booking : b));
        setEditingBooking(null);
      }
    } catch (error) {
      console.error('Error updating booking:', error);
      alert('Failed to update booking. Please try again.');
    }
  };

  const handleDeleteBooking = async (id: string) => {
    if (!confirm('Are you sure you want to delete this booking?')) {
      return;
    }

    try {
      await apiCall(`/bookings/${id}`, {
        method: 'DELETE',
      });

      setBookings(bookings.filter(b => b.id !== id));
    } catch (error) {
      console.error('Error deleting booking:', error);
      alert('Failed to delete booking. Please try again.');
    }
  };

  const handleAcceptBooking = async (booking: any) => {
    try {
      const response = await apiCall(`/bookings/${booking.id}`, {
        method: 'PUT',
        body: JSON.stringify({ ...booking, status: 'confirmed' }),
      });

      if (response.booking) {
        setBookings(bookings.map(b => b.id === booking.id ? response.booking : b));
      }
    } catch (error) {
      console.error('Error accepting booking:', error);
      alert('Failed to accept booking. Please try again.');
    }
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
            className="w-full justify-start text-white transition-all duration-200 bg-purple-500/30 hover:bg-purple-500/40 border border-purple-400/30"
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
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">Bookings Management</h1>
              <p className="text-slate-400">Manage all event bookings and reservations</p>
            </div>
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 border-0">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Booking
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-slate-800 border-purple-500/20">
                <DialogHeader>
                  <DialogTitle className="text-white">Add New Booking</DialogTitle>
                  <DialogDescription className="text-slate-400">
                    Create a new event booking
                  </DialogDescription>
                </DialogHeader>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="eventName" className="text-white">Event Name</Label>
                    <Input
                      id="eventName"
                      value={newBooking.eventName}
                      onChange={(e) => setNewBooking({...newBooking, eventName: e.target.value})}
                      className="bg-slate-700 border-purple-500/20 text-white"
                    />
                  </div>
                  <div>
                    <Label htmlFor="client" className="text-white">Client</Label>
                    <Input
                      id="client"
                      value={newBooking.client}
                      onChange={(e) => setNewBooking({...newBooking, client: e.target.value})}
                      className="bg-slate-700 border-purple-500/20 text-white"
                    />
                  </div>
                  <div>
                    <Label htmlFor="email" className="text-white">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={newBooking.email}
                      onChange={(e) => setNewBooking({...newBooking, email: e.target.value})}
                      className="bg-slate-700 border-purple-500/20 text-white"
                    />
                  </div>
                  <div>
                    <Label htmlFor="date" className="text-white">Date</Label>
                    <Input
                      id="date"
                      type="date"
                      value={newBooking.date}
                      onChange={(e) => setNewBooking({...newBooking, date: e.target.value})}
                      className="bg-slate-700 border-purple-500/20 text-white"
                    />
                  </div>
                  <div>
                    <Label htmlFor="status" className="text-white">Status</Label>
                    <Select value={newBooking.status} onValueChange={(value) => setNewBooking({...newBooking, status: value})}>
                      <SelectTrigger className="bg-slate-700 border-purple-500/20 text-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-slate-700 border-purple-500/20">
                        <SelectItem value="pending">Pending</SelectItem>
                        <SelectItem value="confirmed">Confirmed</SelectItem>
                        <SelectItem value="cancelled">Cancelled</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="service" className="text-white">Service</Label>
                    <Input
                      id="service"
                      value={newBooking.service}
                      onChange={(e) => setNewBooking({...newBooking, service: e.target.value})}
                      className="bg-slate-700 border-purple-500/20 text-white"
                    />
                  </div>
                  <div className="col-span-2">
                    <Label htmlFor="price" className="text-white">Price</Label>
                    <Input
                      id="price"
                      value={newBooking.price}
                      onChange={(e) => setNewBooking({...newBooking, price: e.target.value})}
                      className="bg-slate-700 border-purple-500/20 text-white"
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button 
                    onClick={handleAddBooking}
                    className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 border-0"
                  >
                    Add Booking
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
          
          {/* Bookings Table */}
          <Card className="bg-gradient-to-b from-slate-800/50 to-slate-900/50 border-purple-500/20">
            <CardHeader>
              <CardTitle className="text-white">All Bookings ({bookings.length})</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {loading ? (
                <div className="p-8 text-center text-slate-400">Loading bookings...</div>
              ) : bookings.length === 0 ? (
                <div className="p-8 text-center text-slate-400">No bookings found</div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow className="border-purple-500/20">
                      <TableHead className="text-purple-400">Event Name</TableHead>
                      <TableHead className="text-purple-400">Client</TableHead>
                      <TableHead className="text-purple-400">Date</TableHead>
                      <TableHead className="text-purple-400">Service</TableHead>
                      <TableHead className="text-purple-400">Price</TableHead>
                      <TableHead className="text-purple-400">Status</TableHead>
                      <TableHead className="text-purple-400">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {bookings.map((booking) => (
                      <TableRow key={booking.id} className="border-purple-500/20">
                        <TableCell className="text-white font-medium">{booking.eventName}</TableCell>
                        <TableCell className="text-slate-300">
                          <div>
                            <p>{booking.client}</p>
                            <p className="text-xs text-slate-500">{booking.email}</p>
                          </div>
                        </TableCell>
                        <TableCell className="text-slate-300">{booking.date}</TableCell>
                        <TableCell className="text-slate-300">{booking.service}</TableCell>
                        <TableCell className="text-slate-300 font-medium">{booking.price}</TableCell>
                        <TableCell>
                          <Badge className={getStatusColor(booking.status)}>
                            {booking.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex space-x-2">
                            {booking.status === 'pending' && (
                              <Button 
                                size="sm" 
                                variant="outline" 
                                onClick={() => handleAcceptBooking(booking)}
                                className="border-green-500/50 text-green-400 hover:bg-green-500/10"
                                title="Accept booking"
                              >
                                <CheckCircle className="w-3 h-3" />
                              </Button>
                            )}
                            <Button size="sm" variant="outline" className="border-blue-500/50 text-blue-400 hover:bg-blue-500/10">
                              <Eye className="w-3 h-3" />
                            </Button>
                            <Button 
                              size="sm" 
                              variant="outline" 
                              onClick={() => handleEditBooking(booking)}
                              className="border-purple-500/50 text-purple-400 hover:bg-purple-500/10"
                            >
                              <Edit className="w-3 h-3" />
                            </Button>
                            <Button 
                              size="sm" 
                              variant="outline" 
                              onClick={() => handleDeleteBooking(booking.id)}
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
              )}
            </CardContent>
          </Card>

          {/* Edit Dialog */}
          {editingBooking && (
            <Dialog open={!!editingBooking} onOpenChange={() => setEditingBooking(null)}>
              <DialogContent className="bg-slate-800 border-purple-500/20">
                <DialogHeader>
                  <DialogTitle className="text-white">Edit Booking</DialogTitle>
                  <DialogDescription className="text-slate-400">
                    Update booking information
                  </DialogDescription>
                </DialogHeader>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="editEventName" className="text-white">Event Name</Label>
                    <Input
                      id="editEventName"
                      value={editingBooking.eventName}
                      onChange={(e) => setEditingBooking({...editingBooking, eventName: e.target.value})}
                      className="bg-slate-700 border-purple-500/20 text-white"
                    />
                  </div>
                  <div>
                    <Label htmlFor="editClient" className="text-white">Client</Label>
                    <Input
                      id="editClient"
                      value={editingBooking.client}
                      onChange={(e) => setEditingBooking({...editingBooking, client: e.target.value})}
                      className="bg-slate-700 border-purple-500/20 text-white"
                    />
                  </div>
                  <div>
                    <Label htmlFor="editEmail" className="text-white">Email</Label>
                    <Input
                      id="editEmail"
                      type="email"
                      value={editingBooking.email}
                      onChange={(e) => setEditingBooking({...editingBooking, email: e.target.value})}
                      className="bg-slate-700 border-purple-500/20 text-white"
                    />
                  </div>
                  <div>
                    <Label htmlFor="editDate" className="text-white">Date</Label>
                    <Input
                      id="editDate"
                      type="date"
                      value={editingBooking.date}
                      onChange={(e) => setEditingBooking({...editingBooking, date: e.target.value})}
                      className="bg-slate-700 border-purple-500/20 text-white"
                    />
                  </div>
                  <div>
                    <Label htmlFor="editStatus" className="text-white">Status</Label>
                    <Select value={editingBooking.status} onValueChange={(value) => setEditingBooking({...editingBooking, status: value})}>
                      <SelectTrigger className="bg-slate-700 border-purple-500/20 text-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-slate-700 border-purple-500/20">
                        <SelectItem value="pending">Pending</SelectItem>
                        <SelectItem value="confirmed">Confirmed</SelectItem>
                        <SelectItem value="cancelled">Cancelled</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="editService" className="text-white">Service</Label>
                    <Input
                      id="editService"
                      value={editingBooking.service}
                      onChange={(e) => setEditingBooking({...editingBooking, service: e.target.value})}
                      className="bg-slate-700 border-purple-500/20 text-white"
                    />
                  </div>
                  <div className="col-span-2">
                    <Label htmlFor="editPrice" className="text-white">Price</Label>
                    <Input
                      id="editPrice"
                      value={editingBooking.price}
                      onChange={(e) => setEditingBooking({...editingBooking, price: e.target.value})}
                      className="bg-slate-700 border-purple-500/20 text-white"
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button 
                    onClick={handleUpdateBooking}
                    className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 border-0"
                  >
                    Update Booking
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