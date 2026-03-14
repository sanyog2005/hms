import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Importing the Radiology Modules created in the previous steps
import RadiologistDashboard from './pages/RadiologistDashboard';
import ScanRequests from './pages/ScanRequests';
import ImagingUpload from './pages/ImagingUpload';
import RadiologyReport from './pages/RadiologyReport';

const RadioRoutes = () => {
  return (
    <Routes>
      {/* Default redirect to Dashboard */}
      <Route path="/" element={<Navigate to="dashboard" replace />} />

      {/* Main Radiology Dashboard & Worklist */}
      <Route path="dashboard" element={<RadiologistDashboard />} />

      {/* Scan Scheduling & Requests Management */}
      <Route path="requests" element={<ScanRequests />} />

      {/* PACS / DICOM Imaging Upload */}
      <Route path="upload" element={<ImagingUpload />} />
      
      {/* Diagnostic Reporting & Dictation */}
      <Route path="reports" element={<RadiologyReport />} />

      {/* Dynamic route for reporting on a specific scan 
          e.g., /radiology/reports/RAD-2026-101
      */}
      <Route path="reports/:scanId" element={<RadiologyReport />} />

      {/* Catch-all for 404s within the Radiology Panel */}
      <Route path="*" element={<Navigate to="dashboard" replace />} />
    </Routes>
  );
};

export default RadioRoutes;