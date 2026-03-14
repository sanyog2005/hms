import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// 1. Import Shared Layouts & Public Pages
import DashboardLayout from './layouts/DashboardLayout';
import AuthLayout from './layouts/AuthLayout';
import PatientLayout from './layouts/PatientLayout';
import Login from './pages/Login';
import Unauthorized from './pages/Unauthorized';
import ProtectedRoute from './components/ProtectedRoute';

// 2. Import Roles for Security Checks
import { ROLES } from './utils/roleMapping';

// 3. LAZY LOAD ALL 10 PANELS
// (These files must exist in your src/panels/ folder)
const SuperAdminRoutes = lazy(() => import('./panels/01_super_admin/AdminRoutes'));
const HospitalAdminRoutes = lazy(() => import('./panels/02_hospital_admin/HospitalAdminRoutes'));
const FrontOfficeRoutes = lazy(() => import('./panels/03_front_office/FrontOfficeRoutes'));
const DoctorRoutes = lazy(() => import('./panels/04_doctor/DoctorRoutes'));
const NurseRoutes = lazy(() => import('./panels/05_nursing/NurseRoutes'));
const AccountRoutes = lazy(() => import('./panels/06_account/AccountRoutes'));
const RadioRoutes = lazy(() => import('./panels/07_radio/RadioRoutes'));
const PharmacyRoutes = lazy(() => import('./panels/08_pharmacy/PharmacyRoutes'));
const LabRoutes = lazy(() => import('./panels/09_labTech/LabRoutes'));
const PatientRoutes = lazy(() => import('./panels/10_patient/PatientRoutes'));

function App() {
  return (
    <BrowserRouter>
      {/* Suspense shows a loading spinner while the specific panel code is downloading */}
      <Suspense
        fallback={
          <div className="flex h-screen items-center justify-center bg-gray-50">
            <div className="text-center">
              <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-gray-600 font-medium">Loading Module...</p>
            </div>
          </div>
        }
      >
        <Routes>
          {/* ==============================
              PUBLIC ROUTES (Login, Signup)
             ============================== */}
          <Route element={<AuthLayout />}>
            <Route path="/" element={<Login />} />
            <Route path="/login" element={<Login />} />
            {/* Add <Route path="/signup" element={<Signup />} /> here if needed */}
          </Route>

          <Route path="/unauthorized" element={<Unauthorized />} />

          {/* ==============================
              PROFESSIONAL PANELS (Dashboard Layout)
             ============================== */}
          <Route element={<DashboardLayout />}>
            {/* 👑 Panel 1: Super Admin */}
            <Route
              path="/super-admin/*"
              element={
                <ProtectedRoute allowedRoles={[ROLES.SUPER_ADMIN]}>
                  <SuperAdminRoutes />
                </ProtectedRoute>
              }
            />

            {/* 🏥 Panel 2: Hospital Admin */}
            <Route
              path="/hospital-admin/*"
              element={
                <ProtectedRoute allowedRoles={[ROLES.HOSPITAL_ADMIN]}>
                  <HospitalAdminRoutes />
                </ProtectedRoute>
              }
            />
            {/* 🛎️ Panel 3: Front Office */}
            <Route
              path="/front-office/*"
              element={
                <ProtectedRoute allowedRoles={[ROLES.RECEPTIONIST]}>
                  <FrontOfficeRoutes />
                </ProtectedRoute>
              }
            />

            {/* 🩺 Panel 4: Doctor */}
            <Route
              path="/doctor/*"
              element={
                <ProtectedRoute allowedRoles={[ROLES.DOCTOR]}>
                  <DoctorRoutes />
                </ProtectedRoute>
              }
            />
            <Route
              path="/nurse/*"
              element={
                <ProtectedRoute allowedRoles={[ROLES.NURSE]}>
                  <NurseRoutes />
                </ProtectedRoute>
              }
            />
            <Route
              path="/account/*"
              element={
                <ProtectedRoute allowedRoles={[ROLES.ACOUNT]}>
                  <AccountRoutes />
                </ProtectedRoute>
              }
            />
            <Route
              path="/radio/*"
              element={
                <ProtectedRoute allowedRoles={[ROLES.RADIO]}>
                  <RadioRoutes />
                </ProtectedRoute>
              }
            />
            <Route
              path="/lab/*"
              element={
                <ProtectedRoute allowedRoles={[ROLES.LAB]}>
                  <LabRoutes />
                </ProtectedRoute>
              }
            />
            <Route
              path="/pharmacy/*"
              element={
                <ProtectedRoute allowedRoles={[ROLES.PHARMACY]}>
                  <PharmacyRoutes />
                </ProtectedRoute>
              }
            />
            <Route
              path="/patient/*"
              element={
                <ProtectedRoute allowedRoles={[ROLES.PATIENT]}>
                  <PatientRoutes />
                </ProtectedRoute>
              }
            />
          </Route>
          

          {/* Fallback 404 */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;