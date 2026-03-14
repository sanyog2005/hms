import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Importing the Pharmacy Modules created in the previous steps
import PharmacistDashboard from './pages/PharmacistDashboard';
import PrescriptionManagement from './pages/PrescriptionManagement';
import PharmacyBilling from './pages/PharmacyBilling';
import MedicineInventory from './pages/MedicineInventory';
import SupplierManagement from './pages/SupplierManagement';

const PharmacyRoutes = () => {
  return (
    <Routes>
      {/* Default redirect to Dashboard */}
      <Route path="/" element={<Navigate to="dashboard" replace />} />

      {/* Main Pharmacist Dashboard (Rx & Stock Alerts) */}
      <Route path="dashboard" element={<PharmacistDashboard />} />

      {/* Prescription Dispensing & Pick/Pack Workflow */}
      <Route path="prescriptions" element={<PrescriptionManagement />} />
      
      {/* Dynamic route for dispensing a specific prescription 
          e.g., /pharmacy/prescriptions/RX-8801
      */}
      <Route path="prescriptions/:rxId" element={<PrescriptionManagement />} />

      {/* Point of Sale (POS) & Pharmacy Billing */}
      <Route path="billing" element={<PharmacyBilling />} />

      {/* Medicine Inventory, Expiry & Batch Tracking */}
      <Route path="inventory" element={<MedicineInventory />} />
      
      {/* Supplier Directory & Purchase Orders (Procurement) */}
      <Route path="suppliers" element={<SupplierManagement />} />

      {/* Catch-all for 404s within the Pharmacy Panel */}
      <Route path="*" element={<Navigate to="dashboard" replace />} />
    </Routes>
  );
};

export default PharmacyRoutes;