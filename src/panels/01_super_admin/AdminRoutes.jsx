// src/panels/01_super_admin/AdminRoutes.jsx
import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import HospitalList from './pages/HospitalList';
import HospitalOnboarding from './pages/HospitalOnboarding';
import PackageMaster from './pages/PackageMaster';
import RateMaster from './pages/RateMaster';
import GlobalRoles from './pages/GlobalRoles';
import ApiLogs from './pages/ApiLogs';
import AuditLogs from './pages/AuditLogs';
import BackupRestore from './pages/BackupRestore';
import Subscription from './pages/Subscription';
import HospitalSettings from './pages/HospitalSettings';
import RoleManagement from './pages/RoleManagement';
import StaffManagement from './pages/StaffManagement';
import SystemLogs from './pages/SystemLogs';
import ReportsAnalytics from './pages/ReportsAnalytics';


const AdminRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="hospitals" replace />} />
      
      <Route path="hospitals" element={<HospitalList />} />
      <Route path="hospitals/new" element={<HospitalOnboarding />} />
      <Route path="hospitalsSettings" element={<HospitalSettings />} />
      <Route path="RoleManagement" element={<RoleManagement />} />
      <Route path="StaffManagement" element={<StaffManagement />} />
      <Route path="SystemLogs" element={<SystemLogs />} />

      <Route path="ReportsAnalytics" element={<ReportsAnalytics />} />


      




      <Route path="pmjay-packages" element={<PackageMaster />} />
      <Route path="rate-master" element={<RateMaster />} />
      
      <Route path="roles" element={<GlobalRoles />} />
      <Route path="subscriptions" element={<Subscription />} />
      
      <Route path="logs/api" element={<ApiLogs />} />
      <Route path="logs/audit" element={<AuditLogs />} />
      <Route path="backups" element={<BackupRestore />} />

    </Routes>
  );
};

export default AdminRoutes;