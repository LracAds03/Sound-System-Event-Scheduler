import { createClient } from '@supabase/supabase-js';
import { projectId, publicAnonKey } from './info';

const supabaseUrl = `https://${projectId}.supabase.co`;
const supabaseKey = publicAnonKey;

export const supabase = createClient(supabaseUrl, supabaseKey);

export type User = {
  id: string;
  name: string;
  email: string;
  role: 'customer' | 'admin';
  status: 'active' | 'suspended' | 'pending';
  joinDate: string;
  lastLogin: string;
  bookings: number;
};

export type Service = {
  id: string;
  name: string;
  description: string;
  price: string;
  category: string;
  duration: string;
  status: 'active' | 'inactive';
};

export type Booking = {
  id: string;
  eventName: string;
  client: string;
  email: string;
  date: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  service: string;
  price: string;
  userId: string;
};

// API helper functions
export const apiCall = async (endpoint: string, options: RequestInit = {}) => {
  const session = await supabase.auth.getSession();
  const token = session.data.session?.access_token || publicAnonKey;
  
  const url = `https://${projectId}.supabase.co/functions/v1/make-server-fe3d7026${endpoint}`;
  
  const response = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
      ...options.headers,
    },
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`API call failed: ${response.status} ${errorText}`);
  }

  return response.json();
};