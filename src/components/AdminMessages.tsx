import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Textarea } from './ui/textarea';
import { Shield, BarChart3, Calendar, Package, Users, Settings, LogOut, MessageCircle, Send, Search } from 'lucide-react';
import { Input } from './ui/input';
import { apiCall } from '../utils/supabase/client';

interface AdminMessagesProps {
  navigate: (path: string) => void;
  onLogout: () => void;
}

export function AdminMessages({ navigate, onLogout }: AdminMessagesProps) {
  const [messages, setMessages] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [newMessage, setNewMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      
      // Load all messages
      const messagesResponse = await apiCall('/messages');
      setMessages(messagesResponse.messages || []);
      
      // Load all users
      const usersResponse = await apiCall('/users');
      setUsers(usersResponse.users || []);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSendMessage = async () => {
    if (!newMessage.trim() || !selectedUser) return;
    
    try {
      const messageData = {
        senderId: 'admin',
        senderName: 'Support Team',
        recipientId: selectedUser.id,
        recipientName: selectedUser.name,
        content: newMessage
      };
      
      const response = await apiCall('/messages', {
        method: 'POST',
        body: JSON.stringify(messageData),
      });
      
      if (response.message) {
        setMessages([response.message, ...messages]);
        setNewMessage('');
        
        // Scroll to bottom
        setTimeout(() => {
          const chatContainer = document.getElementById('admin-chat-messages');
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

  const getUserConversations = () => {
    const conversations = new Map();
    
    messages.forEach(msg => {
      const userId = msg.senderId === 'admin' ? msg.recipientId : msg.senderId;
      const userName = msg.senderId === 'admin' ? msg.recipientName : msg.senderName;
      
      if (!conversations.has(userId)) {
        conversations.set(userId, {
          userId,
          userName,
          lastMessage: msg.content,
          timestamp: msg.timestamp,
          unread: !msg.read && msg.recipientId === 'admin'
        });
      } else {
        const existing = conversations.get(userId);
        const existingTime = new Date(existing.timestamp).getTime();
        const msgTime = new Date(msg.timestamp).getTime();
        
        if (msgTime > existingTime) {
          conversations.set(userId, {
            userId,
            userName,
            lastMessage: msg.content,
            timestamp: msg.timestamp,
            unread: !msg.read && msg.recipientId === 'admin'
          });
        }
      }
    });
    
    return Array.from(conversations.values()).sort((a, b) => 
      new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );
  };

  const getSelectedUserMessages = () => {
    if (!selectedUser) return [];
    
    return messages
      .filter(msg => 
        (msg.senderId === selectedUser.id || msg.recipientId === selectedUser.id) &&
        (msg.senderId === 'admin' || msg.recipientId === 'admin')
      )
      .sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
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
            className="w-full justify-start text-white transition-all duration-200 bg-purple-500/30 hover:bg-purple-500/40 border border-purple-400/30"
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

  const conversations = getUserConversations();
  const selectedUserMessages = getSelectedUserMessages();

  return (
    <div className="min-h-screen flex">
      <Sidebar />
      <main className="flex-1 p-8">
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Messages</h1>
            <p className="text-slate-400">Manage user conversations and support requests</p>
          </div>
          
          <div className="grid lg:grid-cols-3 gap-6 h-[700px]">
            {/* Conversations List */}
            <Card className="bg-gradient-to-b from-slate-800/50 to-slate-900/50 border-purple-500/20 overflow-hidden flex flex-col">
              <CardHeader className="border-b border-purple-500/20">
                <CardTitle className="text-white">Conversations</CardTitle>
                <div className="relative mt-4">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <Input
                    placeholder="Search conversations..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="bg-slate-700/50 border-purple-500/20 text-white pl-10"
                  />
                </div>
              </CardHeader>
              
              <CardContent className="flex-1 overflow-y-auto p-0">
                {loading ? (
                  <div className="text-center text-slate-400 p-8">Loading...</div>
                ) : conversations.length === 0 ? (
                  <div className="text-center text-slate-400 p-8">No conversations yet</div>
                ) : (
                  <div className="space-y-1">
                    {conversations
                      .filter(conv => 
                        conv.userName.toLowerCase().includes(searchQuery.toLowerCase())
                      )
                      .map((conv) => (
                        <button
                          key={conv.userId}
                          onClick={() => setSelectedUser({ id: conv.userId, name: conv.userName })}
                          className={`w-full p-4 text-left hover:bg-slate-700/30 transition-colors border-b border-purple-500/10 ${
                            selectedUser?.id === conv.userId ? 'bg-purple-500/20' : ''
                          }`}
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center">
                                <p className="font-medium text-white">{conv.userName}</p>
                                {conv.unread && (
                                  <Badge className="ml-2 bg-pink-500 text-white">New</Badge>
                                )}
                              </div>
                              <p className="text-sm text-slate-400 truncate mt-1">
                                {conv.lastMessage}
                              </p>
                            </div>
                            <span className="text-xs text-slate-500 ml-2">
                              {formatTimestamp(conv.timestamp)}
                            </span>
                          </div>
                        </button>
                      ))}
                  </div>
                )}
              </CardContent>
            </Card>
            
            {/* Chat Window */}
            <Card className="lg:col-span-2 bg-gradient-to-b from-slate-800/50 to-slate-900/50 border-purple-500/20 flex flex-col">
              {selectedUser ? (
                <>
                  <CardHeader className="border-b border-purple-500/20">
                    <CardTitle className="text-white flex items-center">
                      <MessageCircle className="w-5 h-5 mr-2 text-purple-400" />
                      {selectedUser.name}
                    </CardTitle>
                  </CardHeader>
                  
                  <CardContent className="flex-1 overflow-y-auto p-6 space-y-4" id="admin-chat-messages">
                    {selectedUserMessages.length === 0 ? (
                      <div className="text-center text-slate-400 mt-20">
                        <MessageCircle className="w-16 h-16 mx-auto mb-4 text-slate-600" />
                        <p>No messages yet</p>
                      </div>
                    ) : (
                      selectedUserMessages.map((message) => {
                        const isAdmin = message.senderId === 'admin';
                        return (
                          <div key={message.id} className={`flex ${isAdmin ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-[70%] ${isAdmin ? 'order-2' : 'order-1'}`}>
                              <div className={`rounded-lg p-4 ${
                                isAdmin 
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
                      <Textarea 
                        placeholder="Type your reply..." 
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' && !e.shiftKey) {
                            e.preventDefault();
                            handleSendMessage();
                          }
                        }}
                        className="bg-slate-700/50 border-purple-500/20 text-white resize-none"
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
                </>
              ) : (
                <div className="flex-1 flex items-center justify-center">
                  <div className="text-center text-slate-400">
                    <MessageCircle className="w-16 h-16 mx-auto mb-4 text-slate-600" />
                    <p>Select a conversation to start messaging</p>
                  </div>
                </div>
              )}
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
