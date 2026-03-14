import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Importing the Nursing Modules created in the previous steps
import NurseDashboard from './pages/NurseDashboard';
import PatientMonitoring from './pages/PatientMonitoring';
import MedicationAdministration from './pages/MedicationAdministration';
import NursingNotes from './pages/NursingNotes';
import BedManagement from './pages/BedManagement';

// Note: If you have a specific Patient Search or Universal Lookup, 
// it can also be imported here for the nurse role.

const NurseRoutes = () => {
  return (
    <Routes>
      {/* Default redirect to Dashboard */}
      <Route path="/" element={<Navigate to="dashboard" replace />} />

      {/* Main Nurse Station Dashboard */}
      <Route path="dashboard" element={<NurseDashboard />} />

      {/* Care & Clinical Observation Routes */}
      <Route path="medication" element={<MedicationAdministration />} />
      <Route path="Nursingnotes" element={<NursingNotes />} />

      {/* Ward & Facility Management */}
      <Route path="bedManagement" element={<BedManagement />} />
      
      {/* Patient Lookup Access */}

      {/* Dynamic Route for specific patient care if needed 
          e.g., /nurse/vitals/PT-901 
      */}
      <Route path="PatientMonitoring" element={<PatientMonitoring />} />
      

      {/* Catch-all for 404s within the Nurse Panel */}
      <Route path="*" element={<Navigate to="dashboard" replace />} />
    </Routes>
  );
};

export default NurseRoutes;