import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Importing the Accountant Modules created in the previous steps
import AccountantDashboard from './pages/AccountantDashboard';
import BillingManagement from './pages/BillingManagement';
import PaymentManagement from './pages/PaymentManagement';
import ExpenseManagement from './pages/ExpenseManagement';
import FinancialReports from './pages/FinancialReports';

const AccountRoutes = () => {
  return (
    <Routes>
      {/* Default redirect to Dashboard */}
      <Route path="/" element={<Navigate to="dashboard" replace />} />

      {/* Main Financial Dashboard */}
      <Route path="dashboard" element={<AccountantDashboard />} />

      {/* Core Financial Operations */}
      <Route path="billing" element={<BillingManagement />} />
      <Route path="payments" element={<PaymentManagement />} />
      <Route path="expenses" element={<ExpenseManagement />} />
      
      {/* Analytics & Executive Reporting */}
      <Route path="reports" element={<FinancialReports />} />

      {/* Catch-all for 404s within the Accountant Panel */}
      <Route path="*" element={<Navigate to="dashboard" replace />} />
    </Routes>
  );
};

export default AccountRoutes;