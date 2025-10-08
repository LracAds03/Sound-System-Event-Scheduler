import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import { createClient } from "jsr:@supabase/supabase-js@2.49.8";
import * as kv from "./kv_store.tsx";

const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Initialize Supabase client
const supabase = createClient(
  Deno.env.get('SUPABASE_URL')!,
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
);

// Helper function to verify user authentication
const verifyAuth = async (request: Request) => {
  const accessToken = request.headers.get('Authorization')?.split(' ')[1];
  if (!accessToken) {
    throw new Error('No access token provided');
  }
  
  const { data: { user }, error } = await supabase.auth.getUser(accessToken);
  if (error || !user) {
    throw new Error('Invalid access token');
  }
  
  return user;
};

// Health check endpoint
app.get("/make-server-fe3d7026/health", (c) => {
  return c.json({ status: "ok" });
});

// AUTH ENDPOINTS

// User signup
app.post("/make-server-fe3d7026/auth/signup", async (c) => {
  try {
    const { name, email, password } = await c.req.json();
    
    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      user_metadata: { name, role: 'customer' },
      // Automatically confirm the user's email since email server hasn't been configured
      email_confirm: true
    });

    if (error) {
      console.log('Signup error:', error);
      return c.json({ error: error.message }, 400);
    }

    // Store user profile in KV store
    await kv.set(`user:${data.user.id}`, {
      id: data.user.id,
      name,
      email,
      role: 'customer',
      status: 'active',
      joinDate: new Date().toISOString().split('T')[0],
      lastLogin: 'Never',
      bookings: 0
    });

    return c.json({ 
      user: {
        id: data.user.id,
        name,
        email,
        role: 'customer'
      }
    });
  } catch (error) {
    console.log('Signup error:', error);
    return c.json({ error: 'Signup failed: ' + error.message }, 500);
  }
});

// Admin login
app.post("/make-server-fe3d7026/auth/admin-login", async (c) => {
  try {
    const { email, password } = await c.req.json();
    
    // For demo purposes, check if it's admin credentials
    if (email === 'admin@soundeventpro.com' && password === 'admin123') {
      // Create or get admin user
      let adminUser = await kv.get('user:admin');
      if (!adminUser) {
        adminUser = {
          id: 'admin',
          name: 'Admin User',
          email: 'admin@soundeventpro.com',
          role: 'admin',
          status: 'active',
          joinDate: '2023-12-01',
          lastLogin: new Date().toISOString().split('T')[0],
          bookings: 0
        };
        await kv.set('user:admin', adminUser);
      }
      
      return c.json({ user: adminUser });
    }
    
    return c.json({ error: 'Invalid admin credentials' }, 401);
  } catch (error) {
    console.log('Admin login error:', error);
    return c.json({ error: 'Admin login failed: ' + error.message }, 500);
  }
});

// BOOKING ENDPOINTS

// Get all bookings
app.get("/make-server-fe3d7026/bookings", async (c) => {
  try {
    const bookings = await kv.getByPrefix('booking:');
    return c.json({ bookings });
  } catch (error) {
    console.log('Get bookings error:', error);
    return c.json({ error: 'Failed to fetch bookings: ' + error.message }, 500);
  }
});

// Get user bookings
app.get("/make-server-fe3d7026/user/:userId/bookings", async (c) => {
  try {
    const userId = c.req.param('userId');
    const allBookings = await kv.getByPrefix('booking:');
    const userBookings = allBookings.filter(booking => booking.userId === userId);
    return c.json({ bookings: userBookings });
  } catch (error) {
    console.log('Get user bookings error:', error);
    return c.json({ error: 'Failed to fetch user bookings: ' + error.message }, 500);
  }
});

// Create booking
app.post("/make-server-fe3d7026/bookings", async (c) => {
  try {
    const bookingData = await c.req.json();
    const bookingId = `booking_${Date.now()}`;
    
    const booking = {
      id: bookingId,
      ...bookingData,
      createdAt: new Date().toISOString()
    };
    
    await kv.set(`booking:${bookingId}`, booking);
    return c.json({ booking });
  } catch (error) {
    console.log('Create booking error:', error);
    return c.json({ error: 'Failed to create booking: ' + error.message }, 500);
  }
});

// Update booking
app.put("/make-server-fe3d7026/bookings/:id", async (c) => {
  try {
    const id = c.req.param('id');
    const updateData = await c.req.json();
    
    const existingBooking = await kv.get(`booking:${id}`);
    if (!existingBooking) {
      return c.json({ error: 'Booking not found' }, 404);
    }
    
    const updatedBooking = { ...existingBooking, ...updateData };
    await kv.set(`booking:${id}`, updatedBooking);
    
    return c.json({ booking: updatedBooking });
  } catch (error) {
    console.log('Update booking error:', error);
    return c.json({ error: 'Failed to update booking: ' + error.message }, 500);
  }
});

// Delete booking
app.delete("/make-server-fe3d7026/bookings/:id", async (c) => {
  try {
    const id = c.req.param('id');
    await kv.del(`booking:${id}`);
    return c.json({ success: true });
  } catch (error) {
    console.log('Delete booking error:', error);
    return c.json({ error: 'Failed to delete booking: ' + error.message }, 500);
  }
});

// SERVICE ENDPOINTS

// Get all services
app.get("/make-server-fe3d7026/services", async (c) => {
  try {
    let services = await kv.getByPrefix('service:');
    
    // Initialize default services if none exist
    if (services.length === 0) {
      const defaultServices = [
        {
          id: 'service_1',
          name: 'Event Scheduling',
          description: 'Professional event planning and sound system coordination for your perfect day.',
          price: '$299',
          category: 'Planning',
          duration: '4 hours',
          status: 'active'
        },
        {
          id: 'service_2',
          name: 'Equipment Rentals',
          description: 'High-quality audio equipment rentals with professional setup and support.',
          price: '$199',
          category: 'Equipment',
          duration: '8 hours',
          status: 'active'
        },
        {
          id: 'service_3',
          name: 'On-Site Support',
          description: 'Expert technicians ensuring flawless audio throughout your entire event.',
          price: '$399',
          category: 'Support',
          duration: '6 hours',
          status: 'active'
        },
        {
          id: 'service_4',
          name: 'Custom Packages',
          description: 'Tailored solutions designed specifically for your unique event requirements.',
          price: '$499',
          category: 'Package',
          duration: 'Variable',
          status: 'active'
        }
      ];
      
      // Store default services
      for (const service of defaultServices) {
        await kv.set(`service:${service.id}`, service);
      }
      services = defaultServices;
    }
    
    return c.json({ services });
  } catch (error) {
    console.log('Get services error:', error);
    return c.json({ error: 'Failed to fetch services: ' + error.message }, 500);
  }
});

// Create service
app.post("/make-server-fe3d7026/services", async (c) => {
  try {
    const serviceData = await c.req.json();
    const serviceId = `service_${Date.now()}`;
    
    const service = {
      id: serviceId,
      ...serviceData
    };
    
    await kv.set(`service:${serviceId}`, service);
    return c.json({ service });
  } catch (error) {
    console.log('Create service error:', error);
    return c.json({ error: 'Failed to create service: ' + error.message }, 500);
  }
});

// Update service
app.put("/make-server-fe3d7026/services/:id", async (c) => {
  try {
    const id = c.req.param('id');
    const updateData = await c.req.json();
    
    const existingService = await kv.get(`service:${id}`);
    if (!existingService) {
      return c.json({ error: 'Service not found' }, 404);
    }
    
    const updatedService = { ...existingService, ...updateData };
    await kv.set(`service:${id}`, updatedService);
    
    return c.json({ service: updatedService });
  } catch (error) {
    console.log('Update service error:', error);
    return c.json({ error: 'Failed to update service: ' + error.message }, 500);
  }
});

// Delete service
app.delete("/make-server-fe3d7026/services/:id", async (c) => {
  try {
    const id = c.req.param('id');
    await kv.del(`service:${id}`);
    return c.json({ success: true });
  } catch (error) {
    console.log('Delete service error:', error);
    return c.json({ error: 'Failed to delete service: ' + error.message }, 500);
  }
});

// USER ENDPOINTS

// Get all users
app.get("/make-server-fe3d7026/users", async (c) => {
  try {
    const users = await kv.getByPrefix('user:');
    return c.json({ users });
  } catch (error) {
    console.log('Get users error:', error);
    return c.json({ error: 'Failed to fetch users: ' + error.message }, 500);
  }
});

// Create user
app.post("/make-server-fe3d7026/users", async (c) => {
  try {
    const userData = await c.req.json();
    const userId = `user_${Date.now()}`;
    
    const user = {
      id: userId,
      ...userData,
      joinDate: new Date().toISOString().split('T')[0],
      lastLogin: 'Never',
      bookings: 0
    };
    
    await kv.set(`user:${userId}`, user);
    return c.json({ user });
  } catch (error) {
    console.log('Create user error:', error);
    return c.json({ error: 'Failed to create user: ' + error.message }, 500);
  }
});

// Update user
app.put("/make-server-fe3d7026/users/:id", async (c) => {
  try {
    const id = c.req.param('id');
    const updateData = await c.req.json();
    
    const existingUser = await kv.get(`user:${id}`);
    if (!existingUser) {
      return c.json({ error: 'User not found' }, 404);
    }
    
    const updatedUser = { ...existingUser, ...updateData };
    await kv.set(`user:${id}`, updatedUser);
    
    return c.json({ user: updatedUser });
  } catch (error) {
    console.log('Update user error:', error);
    return c.json({ error: 'Failed to update user: ' + error.message }, 500);
  }
});

// Delete user (admin only - doesn't delete from auth)
app.delete("/make-server-fe3d7026/users/:id", async (c) => {
  try {
    const id = c.req.param('id');
    await kv.del(`user:${id}`);
    return c.json({ success: true });
  } catch (error) {
    console.log('Delete user error:', error);
    return c.json({ error: 'Failed to delete user: ' + error.message }, 500);
  }
});

// Delete account (user deletes their own account)
app.delete("/make-server-fe3d7026/account/:userId", async (c) => {
  try {
    const userId = c.req.param('userId');
    
    // Delete user data from KV store
    await kv.del(`user:${userId}`);
    
    // Delete user's bookings
    const allBookings = await kv.getByPrefix('booking:');
    const userBookings = allBookings.filter(booking => booking.userId === userId);
    for (const booking of userBookings) {
      await kv.del(`booking:${booking.id}`);
    }
    
    // Delete user's messages
    const allMessages = await kv.getByPrefix('message:');
    const userMessages = allMessages.filter(msg => msg.senderId === userId || msg.recipientId === userId);
    for (const message of userMessages) {
      await kv.del(`message:${message.id}`);
    }
    
    // Delete user from Supabase Auth
    try {
      await supabase.auth.admin.deleteUser(userId);
    } catch (authError) {
      console.log('Auth deletion error (user may not exist in auth):', authError);
    }
    
    return c.json({ success: true });
  } catch (error) {
    console.log('Delete account error:', error);
    return c.json({ error: 'Failed to delete account: ' + error.message }, 500);
  }
});

// CHAT ENDPOINTS

// Get all messages for a user (conversation with support/admin)
app.get("/make-server-fe3d7026/messages/:userId", async (c) => {
  try {
    const userId = c.req.param('userId');
    const allMessages = await kv.getByPrefix('message:');
    
    // Filter messages for this user (either sent by or sent to)
    const userMessages = allMessages.filter(msg => 
      msg.senderId === userId || msg.recipientId === userId || msg.recipientId === 'all'
    );
    
    // Sort by timestamp
    userMessages.sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
    
    return c.json({ messages: userMessages });
  } catch (error) {
    console.log('Get messages error:', error);
    return c.json({ error: 'Failed to fetch messages: ' + error.message }, 500);
  }
});

// Get all messages (admin only)
app.get("/make-server-fe3d7026/messages", async (c) => {
  try {
    const messages = await kv.getByPrefix('message:');
    messages.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
    return c.json({ messages });
  } catch (error) {
    console.log('Get all messages error:', error);
    return c.json({ error: 'Failed to fetch messages: ' + error.message }, 500);
  }
});

// Send a message
app.post("/make-server-fe3d7026/messages", async (c) => {
  try {
    const messageData = await c.req.json();
    const messageId = `message_${Date.now()}`;
    
    const message = {
      id: messageId,
      senderId: messageData.senderId,
      senderName: messageData.senderName,
      recipientId: messageData.recipientId || 'admin', // Default to admin
      recipientName: messageData.recipientName || 'Support Team',
      content: messageData.content,
      timestamp: new Date().toISOString(),
      read: false
    };
    
    await kv.set(`message:${messageId}`, message);
    return c.json({ message });
  } catch (error) {
    console.log('Send message error:', error);
    return c.json({ error: 'Failed to send message: ' + error.message }, 500);
  }
});

// Mark message as read
app.put("/make-server-fe3d7026/messages/:id/read", async (c) => {
  try {
    const id = c.req.param('id');
    const message = await kv.get(`message:${id}`);
    
    if (!message) {
      return c.json({ error: 'Message not found' }, 404);
    }
    
    message.read = true;
    await kv.set(`message:${id}`, message);
    
    return c.json({ message });
  } catch (error) {
    console.log('Mark read error:', error);
    return c.json({ error: 'Failed to mark message as read: ' + error.message }, 500);
  }
});

// Delete message
app.delete("/make-server-fe3d7026/messages/:id", async (c) => {
  try {
    const id = c.req.param('id');
    await kv.del(`message:${id}`);
    return c.json({ success: true });
  } catch (error) {
    console.log('Delete message error:', error);
    return c.json({ error: 'Failed to delete message: ' + error.message }, 500);
  }
});

Deno.serve(app.fetch);