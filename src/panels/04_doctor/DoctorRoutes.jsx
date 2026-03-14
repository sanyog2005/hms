import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import OPDQueue from './pages/OPDQueue';
import Consultation from './pages/Consultation';
import IPDRounds from './pages/IPDRounds';
import DischargeSummary from './pages/DischargeSummary';
import Teleconsultation from './pages/Teleconsultation';
import ClinicalNotes from './pages/ClinicalNotes';

import LabOrders from './pages/LabOrders';
import ClinicalDashboard from './pages/ClinicalDashboard';
import PatientList from './pages/PatientList';
import AppointmentList from './pages/AppointmentList';
import ConsultationPage from './pages/ConsultationPage';
import PrescriptionManager from './pages/PrescriptionManager';
import LabManager from './pages/LabManager';
import RadiologyDashboard from './pages/RadiologyDashboard';
import FollowUpManagement from './pages/FollowUpManagement';
const DoctorRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="dashboard" replace />} />

      <Route path="dashboard" element={<ClinicalDashboard />} />
      <Route path="patients" element={<PatientList />} />
      <Route path="appointments" element={<AppointmentList />} />
      <Route path="consultation" element={<ConsultationPage />} />
      <Route path="prescription" element={<PrescriptionManager />} />
      <Route path="lab-orders" element={<LabManager />} />
      <Route path="radiology" element={<RadiologyDashboard />} />
      <Route path="follow-ups" element={<FollowUpManagement />} />


      




      <Route path="opd-queue" element={<OPDQueue />} />
      <Route path="consultation/:patientId" element={<Consultation />} />
      <Route path="ipd-rounds" element={<IPDRounds />} />
      <Route path="discharge-summary" element={<DischargeSummary />} />
      <Route path="teleconsultation" element={<Teleconsultation />} />
      <Route path="clinical-notes" element={<ClinicalNotes />} />
      <Route path="prescription" element={<PrescriptionManager />} />
      <Route path="lab-orders" element={<LabOrders />} />
    </Routes>
  );
};

export default DoctorRoutes;