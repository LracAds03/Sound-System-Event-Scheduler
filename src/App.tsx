import { useState } from 'react';
import { LandingPage } from './components/LandingPage';
import { LoginPage } from './components/LoginPage';
import { RegisterPage } from './components/RegisterPage';
import { UserDashboard } from './components/UserDashboard';
import { AdminLogin } from './components/AdminLogin';
import { AdminDashboard } from './components/AdminDashboard';
import { BookingsManagement } from './components/BookingsManagement';
import { ServicesManagement } from './components/ServicesManagement';
import { UsersManagement } from './components/UsersManagement';
import { AdminSettings } from './components/AdminSettings';
import { AdminMessages } from './components/AdminMessages';

export default function App() {
  const [currentPage, setCurrentPage] = useState('/');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [currentUser, setCurrentUser] = useState<any>(null);

  const navigate = (path: string) => {
    setCurrentPage(path);
  };

  const handleLogin = (type: 'user' | 'admin', userData: any) => {
    setIsLoggedIn(true);
    setIsAdmin(type === 'admin');
    setCurrentUser(userData);
    navigate(type === 'admin' ? '/admin/dashboard' : '/dashboard');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setIsAdmin(false);
    setCurrentUser(null);
    navigate('/');
  };

  const renderPage = () => {
    switch (currentPage) {
      case '/':
        return <LandingPage navigate={navigate} />;
      case '/login':
        return <LoginPage navigate={navigate} onLogin={handleLogin} />;
      case '/register':
        return <RegisterPage navigate={navigate} onLogin={handleLogin} />;
      case '/dashboard':
        return <UserDashboard navigate={navigate} onLogout={handleLogout} currentUser={currentUser} />;
      case '/admin/login':
        return <AdminLogin navigate={navigate} onLogin={handleLogin} />;
      case '/admin/dashboard':
        return <AdminDashboard navigate={navigate} onLogout={handleLogout} />;
      case '/admin/bookings':
        return <BookingsManagement navigate={navigate} onLogout={handleLogout} />;
      case '/admin/services':
        return <ServicesManagement navigate={navigate} onLogout={handleLogout} />;
      case '/admin/users':
        return <UsersManagement navigate={navigate} onLogout={handleLogout} />;
      case '/admin/messages':
        return <AdminMessages navigate={navigate} onLogout={handleLogout} />;
      case '/admin/settings':
        return <AdminSettings navigate={navigate} onLogout={handleLogout} />;
      default:
        return <LandingPage navigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      {renderPage()}
    </div>
  );
}