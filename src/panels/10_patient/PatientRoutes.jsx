import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Importing the Patient Modules created in the previous steps
import PatientDashboard from './pages/PatientDashboard';
import AppointmentBooking from './pages/AppointmentBooking';
import MedicalRecords from './pages/MedicalRecords';
import BillingPayments from './pages/BillingPayments';

// Newly added specialized tracking modules
import PatientLabResults from './pages/PatientLabResults';
import PatientPrescriptions from './pages/PatientPrescriptions';
import RadiologyImages from './pages/RadiologyImages';

const PatientRoutes = () => {
  return (
    <Routes>
      {/* Default redirect to Dashboard */}
      <Route path="/" element={<Navigate to="dashboard" replace />} />

      {/* Main Patient Portal & Health Overview */}
      <Route path="dashboard" element={<PatientDashboard />} />

      {/* Doctor Discovery, Slot Selection & Booking */}
      <Route path="book-appointment" element={<AppointmentBooking />} />

      {/* Unified Document Vault */}
      <Route path="records" element={<MedicalRecords />} />
      
      {/* Specific Health Data Trackers */}
      <Route path="prescriptions" element={<PatientPrescriptions />} />
      <Route path="lab-results" element={<PatientLabResults />} />
      <Route path="radiology" element={<RadiologyImages />} />
      
      {/* Financial Ledger, Invoice Management & Online Payments */}
      <Route path="billing" element={<BillingPayments />} />

      {/* Catch-all for 404s within the Patient Panel */}
      <Route path="*" element={<Navigate to="dashboard" replace />} />
    </Routes>
  );
};

export default PatientRoutes;