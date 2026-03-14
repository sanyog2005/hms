import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CreditCard, CheckCircle2, Download, 
  AlertCircle, ChevronRight, Zap, 
  HardDrive, Users, Activity, X, Shield
} from 'lucide-react';

// --- Mock Data ---
const CURRENT_PLAN = {
  name: 'Enterprise Plus',
  price: '$2,499',
  period: 'Monthly',
  renewal: 'Dec 31, 2025',
  status: 'active',
  card: { last4: '4242', brand: 'Visa', expiry: '12/28' }
};

const USAGE_METRICS = [
  { label: 'Active Hospitals', current: 12, max: 20, icon: Activity, color: 'bg-blue-500' },
  { label: 'Staff Accounts', current: 850, max: 1000, icon: Users, color: 'bg-indigo-500' },
  { label: 'Cloud Storage', current: 4.2, max: 10, unit: 'TB', icon: HardDrive, color: 'bg-emerald-500' },
  { label: 'API Calls', current: 8.5, max: 10, unit: 'M/mo', icon: Zap, color: 'bg-amber-500' },
];

const INVOICES = [
  { id: 'INV-2024-001', date: 'Oct 01, 2024', amount: '$2,499.00', status: 'Paid' },
  { id: 'INV-2024-002', date: 'Sep 01, 2024', amount: '$2,499.00', status: 'Paid' },
  { id: 'INV-2024-003', date: 'Aug 01, 2024', amount: '$2,499.00', status: 'Paid' },
];

const PLANS = [
  { name: 'Standard', price: '$999', features: ['5 Hospitals', '200 Staff', '1TB Storage', 'Email Support'] },
  { name: 'Professional', price: '$1,499', features: ['10 Hospitals', '500 Staff', '5TB Storage', 'Priority Support'] },
  { name: 'Enterprise', price: '$2,499', features: ['20 Hospitals', '1000 Staff', '10TB Storage', 'Dedicated Manager'], current: true },
];

// --- Sub-Components ---

const UsageBar = ({ metric, delay }) => {
  const percent = (metric.current / metric.max) * 100;
  
  return (
    <div className="mb-6">
      <div className="flex justify-between items-end mb-2">
        <div className="flex items-center gap-2">
          <metric.icon size={16} className="text-gray-400" />
          <span className="text-sm font-medium text-gray-700">{metric.label}</span>
        </div>
        <span className="text-xs font-bold text-gray-900">
          {metric.current} / {metric.max} {metric.unit || ''}
        </span>
      </div>
      <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${percent}%` }}
          transition={{ duration: 1, delay, ease: "easeOut" }}
          className={`h-full rounded-full ${metric.color}`} 
        />
      </div>
    </div>
  );
};

const Subscription = () => {
  const [showPlans, setShowPlans] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50/50 p-6 font-sans text-gray-800">
      
      {/* Page Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Billing & Licensing</h1>
          <p className="text-sm text-gray-500 mt-1">Manage your subscription tier, payment methods, and invoices.</p>
        </div>
        <button className="text-sm text-indigo-600 font-medium hover:underline flex items-center gap-1">
          <AlertCircle size={16} /> Need help with billing?
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* --- LEFT COLUMN: PLAN & PAYMENT --- */}
        <div className="space-y-6">
          
          {/* Current Plan Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden"
          >
            {/* Decorative Background Blob */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -mr-16 -mt-16 blur-3xl pointer-events-none"></div>

            <div className="flex justify-between items-start mb-6">
              <div>
                <span className="bg-white/20 backdrop-blur-md text-xs font-bold px-2 py-1 rounded text-white border border-white/10 uppercase tracking-wide">
                  Current Plan
                </span>
                <h2 className="text-2xl font-bold mt-3">{CURRENT_PLAN.name}</h2>
                <p className="text-gray-400 text-sm mt-1">{CURRENT_PLAN.price} / {CURRENT_PLAN.period}</p>
              </div>
              <Shield className="text-white/20" size={48} />
            </div>

            <div className="flex items-center gap-2 text-sm text-emerald-400 font-medium bg-emerald-400/10 px-3 py-2 rounded-lg border border-emerald-400/20 w-fit mb-6">
              <CheckCircle2 size={16} /> License Active until {CURRENT_PLAN.renewal}
            </div>

            <button 
              onClick={() => setShowPlans(true)}
              className="w-full bg-white text-gray-900 py-2.5 rounded-lg font-bold text-sm hover:bg-gray-100 transition shadow-lg"
            >
              Change Plan
            </button>
          </motion.div>

          {/* Payment Method */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-xl shadow-sm border border-gray-100 p-6"
          >
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-gray-900 text-sm">Payment Method</h3>
              <button className="text-xs text-indigo-600 font-bold uppercase hover:underline">Edit</button>
            </div>
            
            <div className="flex items-center gap-4 p-4 border border-gray-100 rounded-xl bg-gray-50/50">
              <div className="bg-white p-2 rounded border border-gray-200 shadow-sm">
                <CreditCard size={24} className="text-gray-700" />
              </div>
              <div>
                <p className="text-sm font-bold text-gray-900">•••• •••• •••• {CURRENT_PLAN.card.last4}</p>
                <p className="text-xs text-gray-500">Expires {CURRENT_PLAN.card.expiry}</p>
              </div>
              <div className="ml-auto">
                <span className="text-[10px] font-bold bg-gray-200 text-gray-600 px-2 py-0.5 rounded uppercase">Default</span>
              </div>
            </div>
          </motion.div>

        </div>

        {/* --- MIDDLE COLUMN: USAGE METRICS --- */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 p-8 flex flex-col"
        >
          <div className="flex justify-between items-center mb-8">
            <h3 className="font-bold text-lg text-gray-900">Resource Consumption</h3>
            <span className="text-xs text-gray-500">Resets on Nov 01</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
            {USAGE_METRICS.map((metric, idx) => (
              <UsageBar key={idx} metric={metric} delay={0.3 + (idx * 0.1)} />
            ))}
          </div>

          <div className="mt-auto pt-6 border-t border-gray-100">
            <h4 className="font-bold text-sm text-gray-900 mb-4">Invoice History</h4>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="text-gray-400 border-b border-gray-100">
                    <th className="pb-2 font-medium">Invoice ID</th>
                    <th className="pb-2 font-medium">Date</th>
                    <th className="pb-2 font-medium">Amount</th>
                    <th className="pb-2 font-medium">Status</th>
                    <th className="pb-2 font-medium text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {INVOICES.map((inv) => (
                    <tr key={inv.id} className="group hover:bg-gray-50 transition-colors">
                      <td className="py-3 font-medium text-gray-900">{inv.id}</td>
                      <td className="py-3 text-gray-500">{inv.date}</td>
                      <td className="py-3 font-mono text-gray-700">{inv.amount}</td>
                      <td className="py-3">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-700">
                          <CheckCircle2 size={10} /> {inv.status}
                        </span>
                      </td>
                      <td className="py-3 text-right">
                        <button className="text-gray-400 hover:text-indigo-600 transition-colors">
                          <Download size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>

      </div>

      {/* --- UPGRADE MODAL --- */}
      <AnimatePresence>
        {showPlans && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto"
            >
              <div className="p-6 border-b border-gray-100 flex justify-between items-center sticky top-0 bg-white z-10">
                <h2 className="text-xl font-bold text-gray-900">Upgrade Your Plan</h2>
                <button onClick={() => setShowPlans(false)} className="p-2 hover:bg-gray-100 rounded-full text-gray-500">
                  <X size={20} />
                </button>
              </div>
              
              <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                {PLANS.map((plan) => (
                  <div 
                    key={plan.name} 
                    className={`
                      border rounded-xl p-6 relative flex flex-col
                      ${plan.current 
                        ? 'border-indigo-600 ring-4 ring-indigo-500/10 shadow-lg scale-105 bg-white z-10' 
                        : 'border-gray-200 hover:border-gray-300 bg-gray-50/50'}
                    `}
                  >
                    {plan.current && (
                      <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                        Current Plan
                      </span>
                    )}
                    
                    <h3 className="text-lg font-bold text-gray-900">{plan.name}</h3>
                    <div className="mt-2 mb-6">
                      <span className="text-3xl font-bold text-gray-900">{plan.price}</span>
                      <span className="text-gray-500 text-sm">/month</span>
                    </div>

                    <ul className="space-y-3 mb-8 flex-1">
                      {plan.features.map((feat, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm text-gray-600">
                          <CheckCircle2 size={16} className="text-emerald-500 flex-shrink-0" />
                          {feat}
                        </li>
                      ))}
                    </ul>

                    <button 
                      disabled={plan.current}
                      className={`
                        w-full py-2.5 rounded-lg font-bold text-sm transition-all
                        ${plan.current 
                          ? 'bg-gray-100 text-gray-400 cursor-default' 
                          : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg shadow-indigo-200'}
                      `}
                    >
                      {plan.current ? 'Active' : 'Upgrade Now'}
                    </button>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default Subscription;