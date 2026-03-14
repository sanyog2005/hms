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
const NursingRoutes = lazy(() => import('./panels/05_nursing/NursingRoutes'));
const AyushmanRoutes = lazy(() => import('./panels/06_ayushman/AyushmanRoutes'));
const BillingRoutes = lazy(() => import('./panels/07_billing/BillingRoutes'));
const PharmacyRoutes = lazy(() => import('./panels/08_pharmacy/PharmacyRoutes'));
const LabRoutes = lazy(() => import('./panels/09_lab_radiology/LabRoutes'));
const PatientRoutes = lazy(() => import('./panels/10_patient/PatientRoutes'));

function App() {
  return (
    <BrowserRouter>
      {/* Suspense shows a loading spinner while the specific panel code is downloading */}
      <Suspense fallback={
        <div className="flex h-screen items-center justify-center bg-gray-50">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-600 font-medium">Loading Module...</p>
          </div>
        </div>
      }>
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
              PATIENT PORTAL (Special Layout)
             ============================== */}
          <Route path="/patient-portal/*" element={
            <ProtectedRoute allowedRoles={[ROLES.PATIENT]}>
              <PatientLayout>
                <PatientRoutes />
              </PatientLayout>
            </ProtectedRoute>
          } />


          {/* ==============================
              PROFESSIONAL PANELS (Dashboard Layout)
             ============================== */}
          <Route element={<DashboardLayout />}>
            
            {/* 👑 Panel 1: Super Admin */}
            <Route path="/super-admin/*" element={
              <ProtectedRoute allowedRoles={[ROLES.SUPER_ADMIN]}>
                <SuperAdminRoutes />
              </ProtectedRoute>
            } />

            {/* 🏥 Panel 2: Hospital Admin */}
            <Route path="/hospital-admin/*" element={
              <ProtectedRoute allowedRoles={[ROLES.HOSPITAL_ADMIN]}>
                <HospitalAdminRoutes />
              </ProtectedRoute>
            } />

            {/* 🛎️ Panel 3: Front Office */}
            <Route path="/front-office/*" element={
              <ProtectedRoute allowedRoles={[ROLES.RECEPTIONIST]}>
                <FrontOfficeRoutes />
              </ProtectedRoute>
            } />

            {/* 🩺 Panel 4: Doctor */}
            <Route path="/doctor/*" element={
              <ProtectedRoute allowedRoles={[ROLES.DOCTOR]}>
                <DoctorRoutes />
              </ProtectedRoute>
            } />

            {/* 💉 Panel 5: Nursing */}
            <Route path="/nursing/*" element={
              <ProtectedRoute allowedRoles={[ROLES.NURSE]}>
                <NursingRoutes />
              </ProtectedRoute>
            } />

            {/* 🇮🇳 Panel 6: Ayushman (PM-JAY) */}
            <Route path="/ayushman/*" element={
              <ProtectedRoute allowedRoles={[ROLES.AYUSHMAN]}>
                <AyushmanRoutes />
              </ProtectedRoute>
            } />

            {/* 💰 Panel 7: Billing */}
            <Route path="/billing/*" element={
              <ProtectedRoute allowedRoles={[ROLES.BILLING]}>
                <BillingRoutes />
              </ProtectedRoute>
            } />

            {/* 💊 Panel 8: Pharmacy */}
            <Route path="/pharmacy/*" element={
              <ProtectedRoute allowedRoles={[ROLES.PHARMACY]}>
                <PharmacyRoutes />
              </ProtectedRoute>
            } />

            {/* 🔬 Panel 9: Lab & Radiology */}
            <Route path="/diagnostics/*" element={
              <ProtectedRoute allowedRoles={[ROLES.LAB]}>
                <LabRoutes />
              </ProtectedRoute>
            } />

          </Route>

          {/* Fallback 404 */}
          <Route path="*" element={<Navigate to="/" replace />} />

        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;