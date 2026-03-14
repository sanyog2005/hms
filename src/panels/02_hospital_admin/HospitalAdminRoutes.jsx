import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import AdminDashboard from './pages/AdminDashboard';
import UserManagement from './pages/UserManagement';
import DepartmentSetup from './pages/DepartmentSetup';
import StaffMaster from './pages/StaffMaster';
import BillingRules from './pages/BillingRules';
import InventoryMaster from './pages/InventoryMaster';
import HrPayroll from './pages/HrPayroll';
import SecuritySettings from './pages/SecuritySettings';
import DepartmentManagement from './pages/DepartmentManagement';
import DoctorManagement from './pages/DoctorManagement';
import AppointmentManagement from './pages/AppointmentManagement';
import BedManagement from './pages/BedManagement';
import BillingFinance from './pages/BillingFinance';
import ReportsDashboard from './pages/ReportsDashboard';


const HospitalAdminRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="dashboard" replace />} />
      
      <Route path="dashboard" element={<AdminDashboard />} />
      <Route path="departments" element={<DepartmentManagement />} />
      <Route path="doctors" element={<DoctorManagement />} />
      <Route path="appointments" element={<AppointmentManagement />} />
      <Route path="beds" element={<BedManagement />} />
      <Route path="billing" element={<BillingFinance />} />
      <Route path="reports" element={<ReportsDashboard />} />







      <Route path="users" element={<UserManagement />} />
      <Route path="departments" element={<DepartmentSetup />} />
      <Route path="staff" element={<StaffMaster />} />
      <Route path="billing-rules" element={<BillingRules />} />
      <Route path="inventory" element={<InventoryMaster />} />
      <Route path="hr-payroll" element={<HrPayroll />} />
      <Route path="settings" element={<SecuritySettings />} />
    </Routes>
  );
};

export default HospitalAdminRoutes;