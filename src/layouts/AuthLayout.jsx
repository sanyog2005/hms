import React from 'react';
import { Outlet } from 'react-router-dom';

const AuthLayout = () => {
  return (
    <div className="flex h-screen w-full items-center justify-center bg-gray-50">
      {/* Background decoration (Optional) */}
      <div className="absolute inset-0 bg-blue-600 opacity-5 pointer-events-none" />
      
      {/* Card Container */}
      <div className="z-10 w-full max-w-md p-2">
        {/* Brand Logo or Name */}
        <div className="mb-6 text-center">
          <h1 className="text-3xl font-bold text-blue-700">MediCare+</h1>
          <p className="text-sm text-gray-500">Hospital Management System</p>
        </div>

        {/* This is where <Login /> or <Signup /> will appear */}
        <Outlet />
        
        <div className="mt-8 text-center text-xs text-gray-400">
          © 2024 MediCare+ HMS. Secure & HIPAA Compliant.
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;