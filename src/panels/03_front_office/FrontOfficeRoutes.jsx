import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import ReceptionDashboard from './pages/ReceptionDashboard';
import PatientRegistration from './pages/PatientRegistration';
import AyushmanRegistration from './pages/AyushmanRegistration';
import TokenGeneration from './pages/TokenManagement';
import AppointmentBooking from './pages/AppointmentBooking';
import EnquiryVisitor from './pages/EnquiryVisitor';
import EmergencyReg from './pages/EmergencyReg';
import PatientSearch from './pages/PatientSearch';
import PharmacistDashboard from './pages/PharmacistDashboard';
import PrescriptionManagement from './pages/PrescriptionManagement';
import PharmacyBilling from './pages/PharmacyBilling';
import MedicineInventory from './pages/MedicineInventory';
import SupplierManagement from './pages/SupplierManagement';

const FrontOfficeRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="dashboard" replace />} />
      
      <Route path="dashboard" element={<ReceptionDashboard />} />
      <Route path="registration" element={<PatientRegistration />} />
      <Route path="ayushman-check" element={<AyushmanRegistration />} />
      <Route path="queue" element={<TokenGeneration />} />
      <Route path="search" element={<PatientSearch />} />

      <Route path="pharmacy" element={<PharmacistDashboard />} /> 
      <Route path="prescriptions" element={<PrescriptionManagement />} />
      <Route path="pharmacy-billing" element={<PharmacyBilling />} />
      <Route path="medicine-inventory" element={<MedicineInventory />} />
      <Route path="supplier-management" element={<SupplierManagement />} />

      


      <Route path="appointments" element={<AppointmentBooking />} />
      <Route path="enquiry" element={<EnquiryVisitor />} />
      <Route path="emergency" element={<EmergencyReg />} />

    </Routes>
  );
};

export default FrontOfficeRoutes;