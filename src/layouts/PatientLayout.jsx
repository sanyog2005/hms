import React from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { Home, FileText, Calendar, LogOut, User } from 'lucide-react';

const PatientLayout = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-blue-50 flex flex-col">
      
      {/* Mobile-Friendly Top Navbar */}
      <header className="bg-white shadow-sm sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            {/* Logo */}
            <div className="flex items-center">
              <span className="text-xl font-bold text-blue-600">MediCare+</span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              <Link to="/patient-portal/dashboard" className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium">Dashboard</Link>
              <Link to="/patient-portal/appointments" className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium">Appointments</Link>
              <Link to="/patient-portal/reports" className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium">Lab Reports</Link>
            </nav>

            {/* User Profile / Logout */}
            <div className="flex items-center space-x-4">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                <User size={18} />
              </div>
              <button onClick={handleLogout} className="text-sm text-red-500 hover:text-red-700 font-medium">
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8">
        <Outlet />
      </main>

      {/* Mobile Bottom Navigation (Optional but great for Patient Apps) */}
      <div className="md:hidden fixed bottom-0 w-full bg-white border-t border-gray-200 flex justify-around py-3 z-30">
        <Link to="/patient-portal/dashboard" className="flex flex-col items-center text-xs text-gray-600 hover:text-blue-600">
          <Home size={20} />
          <span className="mt-1">Home</span>
        </Link>
        <Link to="/patient-portal/appointments" className="flex flex-col items-center text-xs text-gray-600 hover:text-blue-600">
          <Calendar size={20} />
          <span className="mt-1">Book</span>
        </Link>
        <Link to="/patient-portal/reports" className="flex flex-col items-center text-xs text-gray-600 hover:text-blue-600">
          <FileText size={20} />
          <span className="mt-1">Reports</span>
        </Link>
      </div>

    </div>
  );
};

export default PatientLayout;