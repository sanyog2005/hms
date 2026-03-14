import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Importing the Laboratory Modules created in the previous steps
import LabTechnicianDashboard from './pages/LabTechnicianDashboard';
import TestRequests from './pages/TestRequests';
import SampleCollection from './pages/SampleCollection';
import TestResults from './pages/TestResults';
import LabReports from './pages/LabReports';

const LabRoutes = () => {
  return (
    <Routes>
      {/* Default redirect to Dashboard */}
      <Route path="/" element={<Navigate to="dashboard" replace />} />

      {/* Main Lab Technician Dashboard & Processing Worklist */}
      <Route path="dashboard" element={<LabTechnicianDashboard />} />

      {/* Order Inbox & Test Accessioning */}
      <Route path="requests" element={<TestRequests />} />

      {/* Phlebotomy, Sample Entry & Barcode Generation */}
      <Route path="collection" element={<SampleCollection />} />
      
      {/* Result Entry, Verification & External Uploads */}
      <Route path="results" element={<TestResults />} />

      {/* Dynamic route for entering results for a specific test 
          e.g., /lab/results/LAB-2026-881
      */}
      <Route path="results/:testId" element={<TestResults />} />

      {/* Published Reports Archive, History & Dispatch */}
      <Route path="reports" element={<LabReports />} />

      {/* Catch-all for 404s within the Laboratory Panel */}
      <Route path="*" element={<Navigate to="dashboard" replace />} />
    </Routes>
  );
};

export default LabRoutes;