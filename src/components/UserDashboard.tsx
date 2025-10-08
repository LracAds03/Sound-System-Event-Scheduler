import { useState, useEffect, useRef } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from './ui/alert-dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Music, Home, Package, Calendar, LogOut, Plus, Edit, X, MessageCircle, Send, Settings, Trash2, AlertTriangle } from 'lucide-react';
import { apiCall, supabase } from '../utils/supabase/client';

interface UserDashboardProps {
  navigate: (path: string) => void;
  onLogout: () => void;
  currentUser: any;
}

export function UserDashboard({ navigate, onLogout, currentUser }: UserDashboardProps) {
  const [activeTab, setActiveTab] = useState('home');
  const [bookings, setBookings] = useState<any[]>([]);
  const [services, setServices] = useState<any[]>([]);
  const [messages, setMessages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [bookingDialogOpen, setBookingDialogOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<any>(null);
  const [newMessage, setNewMessage] = useState('');
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [logoutDialogOpen, setLogoutDialogOpen] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      
      // Load services
      const servicesResponse = await apiCall('/services');
      setServices(servicesResponse.services || []);
      
      // Load user bookings
      if (currentUser?.id) {
        const bookingsResponse = await apiCall(`/user/${currentUser.id}/bookings`);
        setBookings(bookingsResponse.bookings || []);
        
        // Load messages
        const messagesResponse = await apiCall(`/messages/${currentUser.id}`);
        setMessages(messagesResponse.messages || []);
      }
    } catch (error) {
      console.error('Error loading data:', error);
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

  const handleBookService = async (bookingData: any) => {
    try {
      const booking = {
        ...bookingData,
        userId: currentUser?.id,
        status: 'pending',
        client: currentUser?.name,
        email: currentUser?.email,
        service: selectedService?.name,
        price: selectedService?.price
      };

      const response = await apiCall('/bookings', {
        method: 'POST',
        body: JSON.stringify(booking),
      });

      if (response.booking) {
        setBookings([...bookings, response.booking]);
        setBookingDialogOpen(false);
        setSelectedService(null);
      }
    } catch (error) {
      console.error('Error creating booking:', error);
      alert('Failed to create booking. Please try again.');
    }
  };

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut();
      setLogoutDialogOpen(false);
      onLogout();
    } catch (error) {
      console.error('Logout error:', error);
      setLogoutDialogOpen(false);
      onLogout(); // Logout anyway
    }
  };

  const handleDeleteAccount = async () => {
    try {
      if (!currentUser?.id) {
        alert('User not found');
        return;
      }

      const response = await apiCall(`/account/${currentUser.id}`, {
        method: 'DELETE',
      });

      if (response.success) {
        // Sign out and redirect to home
        await supabase.auth.signOut();
        alert('Your account has been successfully deleted.');
        onLogout();
      } else {
        alert('Failed to delete account. Please try again.');
      }
    } catch (error) {
      console.error('Delete account error:', error);
      alert('Failed to delete account. Please try again.');
    }
  };

  const Sidebar = () => (
    <div className="w-64 bg-gradient-to-b from-slate-800/50 to-slate-900/50 border-r border-purple-500/20 backdrop-blur-md">
      <div className="p-6">
        <div className="flex items-center space-x-2 mb-8">
          <Music className="w-6 h-6 text-purple-400" />
          <span className="text-lg font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            SoundEvent Pro
          </span>
        </div>
        
        <nav className="space-y-2">
          <Button
            variant="ghost"
            onClick={() => setActiveTab('home')}
            className={`w-full justify-start text-white transition-all duration-200 ${
              activeTab === 'home' 
                ? 'bg-purple-500/30 hover:bg-purple-500/40 border border-purple-400/30' 
                : 'hover:bg-purple-500/20 hover:border hover:border-purple-400/20'
            }`}
          >
            <Home className="w-4 h-4 mr-2" />
            Home
          </Button>
          <Button
            variant="ghost"
            onClick={() => setActiveTab('services')}
            className={`w-full justify-start text-white transition-all duration-200 ${
              activeTab === 'services' 
                ? 'bg-purple-500/30 hover:bg-purple-500/40 border border-purple-400/30' 
                : 'hover:bg-purple-500/20 hover:border hover:border-purple-400/20'
            }`}
          >
            <Package className="w-4 h-4 mr-2" />
            Services
          </Button>
          <Button
            variant="ghost"
            onClick={() => setActiveTab('bookings')}
            className={`w-full justify-start text-white transition-all duration-200 ${
              activeTab === 'bookings' 
                ? 'bg-purple-500/30 hover:bg-purple-500/40 border border-purple-400/30' 
                : 'hover:bg-purple-500/20 hover:border hover:border-purple-400/20'
            }`}
          >
            <Calendar className="w-4 h-4 mr-2" />
            My Bookings
          </Button>
          <Button
            variant="ghost"
            onClick={() => setActiveTab('chat')}
            className={`w-full justify-start text-white transition-all duration-200 ${
              activeTab === 'chat' 
                ? 'bg-purple-500/30 hover:bg-purple-500/40 border border-purple-400/30' 
                : 'hover:bg-purple-500/20 hover:border hover:border-purple-400/20'
            }`}
          >
            <MessageCircle className="w-4 h-4 mr-2" />
            Chat
            {messages.filter(m => !m.read && m.recipientId === currentUser?.id).length > 0 && (
              <Badge className="ml-auto bg-pink-500 text-white">
                {messages.filter(m => !m.read && m.recipientId === currentUser?.id).length}
              </Badge>
            )}
          </Button>
          <Button
            variant="ghost"
            onClick={() => setActiveTab('settings')}
            className={`w-full justify-start text-white transition-all duration-200 ${
              activeTab === 'settings' 
                ? 'bg-purple-500/30 hover:bg-purple-500/40 border border-purple-400/30' 
                : 'hover:bg-purple-500/20 hover:border hover:border-purple-400/20'
            }`}
          >
            <Settings className="w-4 h-4 mr-2" />
            Settings
          </Button>
        </nav>
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-purple-500/20">
        <div className="mb-4">
          <p className="text-sm text-slate-400">Welcome back,</p>
          <p className="font-medium text-white">{currentUser?.name}</p>
        </div>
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

  const HomeTab = () => (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Welcome back, {currentUser?.name}!</h1>
        <p className="text-slate-400">Manage your bookings and discover our services</p>
      </div>
      
      <div className="grid md:grid-cols-3 gap-6">
        <Card className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 border-purple-500/20">
          <CardHeader>
            <CardTitle className="text-white">Total Bookings</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-purple-400">{bookings.length}</p>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-br from-blue-600/20 to-purple-600/20 border-blue-500/20">
          <CardHeader>
            <CardTitle className="text-white">Active Events</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-blue-400">
              {bookings.filter(b => b.status === 'confirmed').length}
            </p>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-br from-pink-600/20 to-purple-600/20 border-pink-500/20">
          <CardHeader>
            <CardTitle className="text-white">Pending Requests</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-pink-400">
              {bookings.filter(b => b.status === 'pending').length}
            </p>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-gradient-to-b from-slate-800/50 to-slate-900/50 border-purple-500/20">
        <CardHeader>
          <CardTitle className="text-white">Recent Bookings</CardTitle>
        </CardHeader>
        <CardContent>
          {bookings.length > 0 ? (
            <div className="space-y-3">
              {bookings.slice(0, 3).map((booking) => (
                <div key={booking.id} className="flex items-center justify-between p-3 bg-slate-800/30 rounded-lg">
                  <div>
                    <p className="font-medium text-white">{booking.eventName}</p>
                    <p className="text-sm text-slate-400">{booking.date}</p>
                  </div>
                  <Badge className={getStatusColor(booking.status)}>
                    {booking.status}
                  </Badge>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-slate-400">No bookings yet</p>
          )}
        </CardContent>
      </Card>
    </div>
  );

  const ServicesTab = () => {
    const [eventName, setEventName] = useState('');
    const [eventDate, setEventDate] = useState('');
    const [details, setDetails] = useState('');
    const [downpaymentOption, setDownpaymentOption] = useState('full');
    const [customDownpayment, setCustomDownpayment] = useState('');

    const handleBookingSubmit = () => {
      const bookingData = {
        eventName,
        date: eventDate,
        details,
        downpaymentOption,
        customDownpayment: downpaymentOption === 'custom' ? customDownpayment : null
      };
      handleBookService(bookingData);
      setEventName('');
      setEventDate('');
      setDetails('');
      setDownpaymentOption('full');
      setCustomDownpayment('');
    };

    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Our Services</h1>
          <p className="text-slate-400">Book professional audio services for your events</p>
        </div>
        
        {loading ? (
          <div className="text-center text-slate-400">Loading services...</div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {services.map((service) => (
              <Card key={service.id} className="bg-gradient-to-b from-slate-800/50 to-slate-900/50 border-purple-500/20 hover:border-purple-400/40 transition-all duration-300">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-white">{service.name}</CardTitle>
                    <span className="text-2xl font-bold text-purple-400">{service.price}</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-400 mb-2">{service.description}</p>
                  <p className="text-sm text-slate-500 mb-4">Category: {service.category} • Duration: {service.duration}</p>
                  <Button 
                    onClick={() => {
                      setSelectedService(service);
                      setBookingDialogOpen(true);
                    }}
                    className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 border-0"
                  >
                    Book Now
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        <Dialog open={bookingDialogOpen} onOpenChange={setBookingDialogOpen}>
          <DialogContent className="bg-slate-800 border-purple-500/20 max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-white">Book {selectedService?.name}</DialogTitle>
              <DialogDescription className="text-slate-400">
                Fill out the details for your booking
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="eventName" className="text-white">Event Name</Label>
                <Input 
                  id="eventName" 
                  placeholder="Wedding Reception" 
                  value={eventName}
                  onChange={(e) => setEventName(e.target.value)}
                  className="bg-slate-700 border-purple-500/20 text-white" 
                />
              </div>
              <div>
                <Label htmlFor="eventDate" className="text-white">Event Date</Label>
                <Input 
                  id="eventDate" 
                  type="date" 
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="bg-slate-700 border-purple-500/20 text-white" 
                />
              </div>
              <div>
                <Label htmlFor="details" className="text-white">Additional Details</Label>
                <Textarea 
                  id="details" 
                  placeholder="Tell us about your event..." 
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  className="bg-slate-700 border-purple-500/20 text-white" 
                />
              </div>
              <div>
                <Label htmlFor="downpayment" className="text-white">Payment Option</Label>
                <Select value={downpaymentOption} onValueChange={setDownpaymentOption}>
                  <SelectTrigger className="bg-slate-700 border-purple-500/20 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-700 border-purple-500/20">
                    <SelectItem value="full" className="text-white">Pay Full Amount</SelectItem>
                    <SelectItem value="50" className="text-white">50% Downpayment</SelectItem>
                    <SelectItem value="30" className="text-white">30% Downpayment</SelectItem>
                    <SelectItem value="custom" className="text-white">Custom Amount</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              {downpaymentOption === 'custom' && (
                <div>
                  <Label htmlFor="customDownpayment" className="text-white">Custom Downpayment Amount</Label>
                  <Input 
                    id="customDownpayment" 
                    type="number"
                    placeholder="Enter amount" 
                    value={customDownpayment}
                    onChange={(e) => setCustomDownpayment(e.target.value)}
                    className="bg-slate-700 border-purple-500/20 text-white" 
                  />
                </div>
              )}
              {selectedService && downpaymentOption !== 'full' && downpaymentOption !== 'custom' && (
                <div className="bg-purple-500/10 border border-purple-500/20 rounded-lg p-3">
                  <p className="text-sm text-slate-300">
                    Service Price: <span className="text-purple-400 font-medium">{selectedService.price}</span>
                  </p>
                  <p className="text-sm text-slate-300 mt-1">
                    Downpayment ({downpaymentOption}%): <span className="text-green-400 font-medium">
                      {selectedService.price.replace(/[^\d]/g, '') ? 
                        `₱${(parseFloat(selectedService.price.replace(/[^\d.]/g, '')) * parseFloat(downpaymentOption) / 100).toFixed(2)}` : 
                        'N/A'}
                    </span>
                  </p>
                </div>
              )}
            </div>
            <DialogFooter>
              <Button 
                onClick={handleBookingSubmit}
                disabled={!eventName || !eventDate}
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 border-0 disabled:opacity-50"
              >
                Confirm Booking
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    );
  };

  const BookingsTab = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">My Bookings</h1>
          <p className="text-slate-400">Manage your event bookings</p>
        </div>
      </div>
      
      <Card className="bg-gradient-to-b from-slate-800/50 to-slate-900/50 border-purple-500/20">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="border-purple-500/20">
                <TableHead className="text-purple-400">Event Name</TableHead>
                <TableHead className="text-purple-400">Date</TableHead>
                <TableHead className="text-purple-400">Service</TableHead>
                <TableHead className="text-purple-400">Status</TableHead>
                <TableHead className="text-purple-400">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {bookings.map((booking) => (
                <TableRow key={booking.id} className="border-purple-500/20">
                  <TableCell className="text-white">{booking.eventName}</TableCell>
                  <TableCell className="text-slate-300">{booking.date}</TableCell>
                  <TableCell className="text-slate-300">{booking.service}</TableCell>
                  <TableCell>
                    <Badge className={getStatusColor(booking.status)}>
                      {booking.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline" className="border-purple-500/50 text-purple-400 hover:bg-purple-500/10">
                        <Edit className="w-3 h-3" />
                      </Button>
                      <Button size="sm" variant="outline" className="border-red-500/50 text-red-400 hover:bg-red-500/10">
                        <X className="w-3 h-3" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );

  const ChatTab = () => {
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    const handleSendMessage = async () => {
      if (!newMessage.trim()) return;
      
      try {
        const messageData = {
          senderId: currentUser?.id,
          senderName: currentUser?.name,
          recipientId: 'admin',
          recipientName: 'Support Team',
          content: newMessage
        };
        
        const response = await apiCall('/messages', {
          method: 'POST',
          body: JSON.stringify(messageData),
        });
        
        if (response.message) {
          setMessages([...messages, response.message]);
          setNewMessage('');
          
          // Refocus the textarea after sending
          setTimeout(() => {
            textareaRef.current?.focus();
          }, 0);
          
          // Scroll to bottom
          setTimeout(() => {
            const chatContainer = document.getElementById('chat-messages');
            if (chatContainer) {
              chatContainer.scrollTop = chatContainer.scrollHeight;
            }
          }, 100);
        }
      } catch (error) {
        console.error('Error sending message:', error);
        alert('Failed to send message. Please try again.');
      }
    };

    const formatTimestamp = (timestamp: string) => {
      const date = new Date(timestamp);
      const now = new Date();
      const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60);
      
      if (diffInHours < 24) {
        return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
      } else {
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      }
    };

    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Chat with Support</h1>
          <p className="text-slate-400">Get help from our support team</p>
        </div>
        
        <Card className="bg-gradient-to-b from-slate-800/50 to-slate-900/50 border-purple-500/20 h-[600px] flex flex-col">
          <CardHeader className="border-b border-purple-500/20">
            <CardTitle className="text-white flex items-center">
              <MessageCircle className="w-5 h-5 mr-2 text-purple-400" />
              Support Chat
            </CardTitle>
          </CardHeader>
          
          <CardContent className="flex-1 overflow-y-auto p-6 space-y-4" id="chat-messages">
            {messages.length === 0 ? (
              <div className="text-center text-slate-400 mt-20">
                <MessageCircle className="w-16 h-16 mx-auto mb-4 text-slate-600" />
                <p>No messages yet. Start a conversation with our support team!</p>
              </div>
            ) : (
              messages.map((message) => {
                const isCurrentUser = message.senderId === currentUser?.id;
                return (
                  <div key={message.id} className={`flex ${isCurrentUser ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[70%] ${isCurrentUser ? 'order-2' : 'order-1'}`}>
                      <div className={`rounded-lg p-4 ${
                        isCurrentUser 
                          ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white' 
                          : 'bg-slate-700/50 text-white'
                      }`}>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs opacity-80">{message.senderName}</span>
                          <span className="text-xs opacity-60 ml-2">{formatTimestamp(message.timestamp)}</span>
                        </div>
                        <p className="text-sm">{message.content}</p>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </CardContent>
          
          <div className="border-t border-purple-500/20 p-4">
            <div className="flex space-x-2">
              <textarea
                ref={textareaRef}
                placeholder="Type your message..." 
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSendMessage();
                  }
                }}
                className="flex-1 bg-slate-700/50 border border-purple-500/20 text-white resize-none rounded-md px-3 py-2 text-base outline-none focus:ring-2 focus:ring-purple-500/50 placeholder:text-slate-400"
                rows={2}
              />
              <Button 
                onClick={handleSendMessage}
                disabled={!newMessage.trim()}
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 border-0 disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </Card>
      </div>
    );
  };

  const SettingsTab = () => (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Account Settings</h1>
        <p className="text-slate-400">Manage your account preferences and data</p>
      </div>
      
      <Card className="bg-gradient-to-b from-slate-800/50 to-slate-900/50 border-purple-500/20">
        <CardHeader>
          <CardTitle className="text-white">Profile Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label className="text-slate-300">Name</Label>
            <p className="text-white mt-1">{currentUser?.name}</p>
          </div>
          <div>
            <Label className="text-slate-300">Email</Label>
            <p className="text-white mt-1">{currentUser?.email}</p>
          </div>
          <div>
            <Label className="text-slate-300">Account Status</Label>
            <p className="text-white mt-1">{currentUser?.status || 'Active'}</p>
          </div>
          <div>
            <Label className="text-slate-300">Member Since</Label>
            <p className="text-white mt-1">{currentUser?.joinDate || 'N/A'}</p>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-b from-red-900/20 to-slate-900/50 border-red-500/30">
        <CardHeader>
          <CardTitle className="text-white flex items-center">
            <AlertTriangle className="w-5 h-5 mr-2 text-red-400" />
            Danger Zone
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h3 className="text-white font-medium mb-2">Delete Account</h3>
            <p className="text-slate-400 text-sm mb-4">
              Once you delete your account, there is no going back. This will permanently delete your account, all your bookings, and all your messages.
            </p>
            <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
              <AlertDialogTrigger asChild>
                <Button variant="destructive" className="bg-red-600 hover:bg-red-700 text-white">
                  <Trash2 className="w-4 h-4 mr-2" />
                  Delete My Account
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent className="bg-slate-800 border-red-500/30">
                <AlertDialogHeader>
                  <AlertDialogTitle className="text-white flex items-center">
                    <AlertTriangle className="w-5 h-5 mr-2 text-red-400" />
                    Are you absolutely sure?
                  </AlertDialogTitle>
                  <AlertDialogDescription className="text-slate-300">
                    This action cannot be undone. This will permanently delete your account and remove all your data from our servers including:
                    <ul className="list-disc list-inside mt-2 space-y-1">
                      <li>Your profile information</li>
                      <li>All your bookings ({bookings.length} total)</li>
                      <li>All your chat messages</li>
                      <li>Your login credentials</li>
                    </ul>
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel className="bg-slate-700 text-white hover:bg-slate-600">
                    Cancel
                  </AlertDialogCancel>
                  <AlertDialogAction 
                    onClick={handleDeleteAccount}
                    className="bg-red-600 hover:bg-red-700 text-white"
                  >
                    Yes, Delete My Account
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <div className="min-h-screen flex">
      <Sidebar />
      <main className="flex-1 p-8">
        {activeTab === 'home' && <HomeTab />}
        {activeTab === 'services' && <ServicesTab />}
        {activeTab === 'bookings' && <BookingsTab />}
        {activeTab === 'chat' && <ChatTab />}
        {activeTab === 'settings' && <SettingsTab />}
      </main>

      {/* Logout Confirmation Dialog */}
      <AlertDialog open={logoutDialogOpen} onOpenChange={setLogoutDialogOpen}>
        <AlertDialogContent className="bg-slate-800 border-purple-500/30">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-white">Are you sure you want to logout?</AlertDialogTitle>
            <AlertDialogDescription className="text-slate-300">
              You will be redirected to the home page and will need to login again to access your dashboard.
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