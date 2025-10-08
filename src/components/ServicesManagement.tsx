import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Shield, BarChart3, Calendar, Package, Users, Settings, LogOut, Plus, Edit, Trash, MessageCircle } from 'lucide-react';
import { apiCall } from '../utils/supabase/client';

interface ServicesManagementProps {
  navigate: (path: string) => void;
  onLogout: () => void;
}

export function ServicesManagement({ navigate, onLogout }: ServicesManagementProps) {
  const [services, setServices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [editingService, setEditingService] = useState<any>(null);
  const [newService, setNewService] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    duration: '',
    status: 'active'
  });

  useEffect(() => {
    loadServices();
  }, []);

  const loadServices = async () => {
    try {
      setLoading(true);
      const response = await apiCall('/services');
      setServices(response.services || []);
    } catch (error) {
      console.error('Error loading services:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddService = async () => {
    try {
      const response = await apiCall('/services', {
        method: 'POST',
        body: JSON.stringify(newService),
      });

      if (response.service) {
        setServices([...services, response.service]);
        setNewService({
          name: '',
          description: '',
          price: '',
          category: '',
          duration: '',
          status: 'active'
        });
        setIsAddDialogOpen(false);
      }
    } catch (error) {
      console.error('Error creating service:', error);
      alert('Failed to create service. Please try again.');
    }
  };

  const handleEditService = (service: any) => {
    setEditingService({ ...service });
  };

  const handleUpdateService = async () => {
    try {
      const response = await apiCall(`/services/${editingService.id}`, {
        method: 'PUT',
        body: JSON.stringify(editingService),
      });

      if (response.service) {
        setServices(services.map(s => s.id === editingService.id ? response.service : s));
        setEditingService(null);
      }
    } catch (error) {
      console.error('Error updating service:', error);
      alert('Failed to update service. Please try again.');
    }
  };

  const handleDeleteService = async (id: string) => {
    if (!confirm('Are you sure you want to delete this service?')) {
      return;
    }

    try {
      await apiCall(`/services/${id}`, {
        method: 'DELETE',
      });

      setServices(services.filter(s => s.id !== id));
    } catch (error) {
      console.error('Error deleting service:', error);
      alert('Failed to delete service. Please try again.');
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
            onClick={() => navigate('/admin/bookings')}
            className="w-full justify-start text-white transition-all duration-200 hover:bg-purple-500/20 hover:border hover:border-purple-400/20"
          >
            <Calendar className="w-4 h-4 mr-2" />
            Bookings
          </Button>
          <Button
            variant="ghost"
            className="w-full justify-start text-white transition-all duration-200 bg-purple-500/30 hover:bg-purple-500/40 border border-purple-400/30"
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
              <h1 className="text-3xl font-bold text-white mb-2">Services Management</h1>
              <p className="text-slate-400">Manage your audio services and packages</p>
            </div>
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 border-0">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Service
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-slate-800 border-purple-500/20 max-w-2xl">
                <DialogHeader>
                  <DialogTitle className="text-white">Add New Service</DialogTitle>
                  <DialogDescription className="text-slate-400">
                    Create a new audio service offering
                  </DialogDescription>
                </DialogHeader>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="serviceName" className="text-white">Service Name</Label>
                    <Input
                      id="serviceName"
                      value={newService.name}
                      onChange={(e) => setNewService({...newService, name: e.target.value})}
                      className="bg-slate-700 border-purple-500/20 text-white"
                    />
                  </div>
                  <div>
                    <Label htmlFor="category" className="text-white">Category</Label>
                    <Input
                      id="category"
                      value={newService.category}
                      onChange={(e) => setNewService({...newService, category: e.target.value})}
                      className="bg-slate-700 border-purple-500/20 text-white"
                    />
                  </div>
                  <div>
                    <Label htmlFor="price" className="text-white">Price</Label>
                    <Input
                      id="price"
                      value={newService.price}
                      onChange={(e) => setNewService({...newService, price: e.target.value})}
                      placeholder="$299"
                      className="bg-slate-700 border-purple-500/20 text-white"
                    />
                  </div>
                  <div>
                    <Label htmlFor="duration" className="text-white">Duration</Label>
                    <Input
                      id="duration"
                      value={newService.duration}
                      onChange={(e) => setNewService({...newService, duration: e.target.value})}
                      placeholder="4 hours"
                      className="bg-slate-700 border-purple-500/20 text-white"
                    />
                  </div>
                  <div className="col-span-2">
                    <Label htmlFor="description" className="text-white">Description</Label>
                    <Textarea
                      id="description"
                      value={newService.description}
                      onChange={(e) => setNewService({...newService, description: e.target.value})}
                      className="bg-slate-700 border-purple-500/20 text-white"
                      rows={3}
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button 
                    onClick={handleAddService}
                    className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 border-0"
                  >
                    Add Service
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>

          {/* Stats */}
          <div className="grid md:grid-cols-4 gap-6">
            <Card className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 border-purple-500/20">
              <CardContent className="p-6">
                <div className="text-2xl font-bold text-white">{services.length}</div>
                <p className="text-purple-300">Total Services</p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-green-600/20 to-blue-600/20 border-green-500/20">
              <CardContent className="p-6">
                <div className="text-2xl font-bold text-white">{services.filter(s => s.status === 'active').length}</div>
                <p className="text-green-300">Active Services</p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-orange-600/20 to-red-600/20 border-orange-500/20">
              <CardContent className="p-6">
                <div className="text-2xl font-bold text-white">{services.filter(s => s.status === 'inactive').length}</div>
                <p className="text-orange-300">Inactive Services</p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-blue-600/20 to-purple-600/20 border-blue-500/20">
              <CardContent className="p-6">
                <div className="text-2xl font-bold text-white">{new Set(services.map(s => s.category)).size}</div>
                <p className="text-blue-300">Categories</p>
              </CardContent>
            </Card>
          </div>
          
          {/* Services Table */}
          <Card className="bg-gradient-to-b from-slate-800/50 to-slate-900/50 border-purple-500/20">
            <CardHeader>
              <CardTitle className="text-white">All Services ({services.length})</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow className="border-purple-500/20">
                    <TableHead className="text-purple-400">Service Name</TableHead>
                    <TableHead className="text-purple-400">Category</TableHead>
                    <TableHead className="text-purple-400">Price</TableHead>
                    <TableHead className="text-purple-400">Duration</TableHead>
                    <TableHead className="text-purple-400">Status</TableHead>
                    <TableHead className="text-purple-400">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {services.map((service) => (
                    <TableRow key={service.id} className="border-purple-500/20">
                      <TableCell className="text-white">
                        <div>
                          <p className="font-medium">{service.name}</p>
                          <p className="text-sm text-slate-400 truncate max-w-xs">{service.description}</p>
                        </div>
                      </TableCell>
                      <TableCell className="text-slate-300">{service.category}</TableCell>
                      <TableCell className="text-slate-300 font-medium">{service.price}</TableCell>
                      <TableCell className="text-slate-300">{service.duration}</TableCell>
                      <TableCell>
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          service.status === 'active' 
                            ? 'bg-green-500/20 text-green-400' 
                            : 'bg-orange-500/20 text-orange-400'
                        }`}>
                          {service.status}
                        </span>
                      </TableCell>
                      <TableCell>
                        <div className="flex space-x-2">
                          <Button 
                            size="sm" 
                            variant="outline" 
                            onClick={() => handleEditService(service)}
                            className="border-purple-500/50 text-purple-400 hover:bg-purple-500/10"
                          >
                            <Edit className="w-3 h-3" />
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline" 
                            onClick={() => handleDeleteService(service.id)}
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
          {editingService && (
            <Dialog open={!!editingService} onOpenChange={() => setEditingService(null)}>
              <DialogContent className="bg-slate-800 border-purple-500/20 max-w-2xl">
                <DialogHeader>
                  <DialogTitle className="text-white">Edit Service</DialogTitle>
                  <DialogDescription className="text-slate-400">
                    Update service information
                  </DialogDescription>
                </DialogHeader>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="editServiceName" className="text-white">Service Name</Label>
                    <Input
                      id="editServiceName"
                      value={editingService.name}
                      onChange={(e) => setEditingService({...editingService, name: e.target.value})}
                      className="bg-slate-700 border-purple-500/20 text-white"
                    />
                  </div>
                  <div>
                    <Label htmlFor="editCategory" className="text-white">Category</Label>
                    <Input
                      id="editCategory"
                      value={editingService.category}
                      onChange={(e) => setEditingService({...editingService, category: e.target.value})}
                      className="bg-slate-700 border-purple-500/20 text-white"
                    />
                  </div>
                  <div>
                    <Label htmlFor="editPrice" className="text-white">Price</Label>
                    <Input
                      id="editPrice"
                      value={editingService.price}
                      onChange={(e) => setEditingService({...editingService, price: e.target.value})}
                      className="bg-slate-700 border-purple-500/20 text-white"
                    />
                  </div>
                  <div>
                    <Label htmlFor="editDuration" className="text-white">Duration</Label>
                    <Input
                      id="editDuration"
                      value={editingService.duration}
                      onChange={(e) => setEditingService({...editingService, duration: e.target.value})}
                      className="bg-slate-700 border-purple-500/20 text-white"
                    />
                  </div>
                  <div className="col-span-2">
                    <Label htmlFor="editDescription" className="text-white">Description</Label>
                    <Textarea
                      id="editDescription"
                      value={editingService.description}
                      onChange={(e) => setEditingService({...editingService, description: e.target.value})}
                      className="bg-slate-700 border-purple-500/20 text-white"
                      rows={3}
                    />
                  </div>
                  <div>
                    <Label className="text-white">Status</Label>
                    <div className="flex space-x-4 mt-2">
                      <label className="flex items-center space-x-2">
                        <input
                          type="radio"
                          name="status"
                          value="active"
                          checked={editingService.status === 'active'}
                          onChange={(e) => setEditingService({...editingService, status: e.target.value})}
                          className="text-purple-400"
                        />
                        <span className="text-white">Active</span>
                      </label>
                      <label className="flex items-center space-x-2">
                        <input
                          type="radio"
                          name="status"
                          value="inactive"
                          checked={editingService.status === 'inactive'}
                          onChange={(e) => setEditingService({...editingService, status: e.target.value})}
                          className="text-purple-400"
                        />
                        <span className="text-white">Inactive</span>
                      </label>
                    </div>
                  </div>
                </div>
                <DialogFooter>
                  <Button 
                    onClick={handleUpdateService}
                    className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 border-0"
                  >
                    Update Service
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