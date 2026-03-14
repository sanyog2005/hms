import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CreditCard, Shield, Percent, Search, 
  Save, RefreshCw, AlertCircle, CheckCircle2, 
  Filter, Plus, Calculator, ArrowRight 
} from 'lucide-react';

// --- Mock Data ---
const SERVICES = [
  { id: 'OPD-001', name: 'General Consultation', category: 'Consultation', standardRate: 500, govRate: 150, lastUpdated: '2 days ago' },
  { id: 'OPD-002', name: 'Specialist Consultation', category: 'Consultation', standardRate: 1200, govRate: 300, lastUpdated: '2 days ago' },
  { id: 'RAD-104', name: 'Chest X-Ray PA View', category: 'Radiology', standardRate: 800, govRate: 300, lastUpdated: '1 week ago' },
  { id: 'RAD-205', name: 'MRI Brain (Contrast)', category: 'Radiology', standardRate: 6500, govRate: 2500, lastUpdated: '1 week ago' },
  { id: 'LAB-552', name: 'Complete Blood Count', category: 'Laboratory', standardRate: 450, govRate: 200, lastUpdated: '3 days ago' },
  { id: 'LAB-993', name: 'Lipid Profile', category: 'Laboratory', standardRate: 1100, govRate: 500, lastUpdated: '3 days ago' },
];

const TABS = [
  { id: 'rates', label: 'Service Rate Cards', icon: CreditCard },
  { id: 'insurance', label: 'Insurance Mapping', icon: Shield },
  { id: 'discounts', label: 'Discount Logic', icon: Percent },
];

// --- Sub-Components ---

const ServiceRow = ({ service, onUpdate }) => {
  const [rate, setRate] = useState(service.standardRate);
  const isModified = rate !== service.standardRate;

  return (
    <motion.tr 
      layout
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }}
      className={`group border-b border-gray-50 hover:bg-gray-50/80 transition-colors ${isModified ? 'bg-blue-50/30' : ''}`}
    >
      <td className="p-4">
        <span className="font-mono text-xs font-bold text-gray-500 bg-gray-100 px-2 py-1 rounded">
          {service.id}
        </span>
      </td>
      <td className="p-4">
        <p className="text-sm font-semibold text-gray-900">{service.name}</p>
        <p className="text-xs text-gray-400">{service.category}</p>
      </td>
      <td className="p-4">
        <div className="flex items-center gap-2 relative">
          <span className="text-gray-400 text-sm">₹</span>
          <input 
            type="number" 
            value={rate}
            onChange={(e) => setRate(Number(e.target.value))}
            className={`
              w-24 p-2 text-sm font-bold border rounded-lg outline-none transition-all
              ${isModified ? 'border-blue-500 ring-2 ring-blue-500/10 text-blue-700' : 'border-gray-200 text-gray-700 focus:border-indigo-500'}
            `}
          />
          {isModified && (
            <motion.div 
              initial={{ scale: 0 }} animate={{ scale: 1 }}
              className="absolute -right-8 text-blue-600"
            >
              <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mb-1"></div>
            </motion.div>
          )}
        </div>
      </td>
      <td className="p-4">
        <div className="flex flex-col">
          <span className="text-sm font-medium text-gray-600">₹ {service.govRate}</span>
          {rate < service.govRate && (
            <span className="text-[10px] text-red-500 flex items-center gap-1 font-bold">
              <AlertCircle size={10} /> Below Floor
            </span>
          )}
        </div>
      </td>
      <td className="p-4 text-right">
        <span className="text-xs text-gray-400">{service.lastUpdated}</span>
      </td>
    </motion.tr>
  );
};

const BillingRules = () => {
  const [activeTab, setActiveTab] = useState('rates');
  const [searchTerm, setSearchTerm] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [showBulk, setShowBulk] = useState(false);

  // Filter Logic
  const filteredServices = SERVICES.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => setIsSaving(false), 1500);
  };

  return (
    <div className="min-h-screen bg-gray-50/50 p-6 font-sans text-gray-800">
      
      {/* --- HEADER --- */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Billing Rules Engine</h1>
          <p className="text-sm text-gray-500 mt-1">Manage service catalogs, TPA mappings, and automated pricing logic.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right hidden md:block mr-4">
            <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">Last Sync</p>
            <p className="text-sm font-bold text-gray-700 flex items-center gap-1 justify-end">
               <CheckCircle2 size={14} className="text-emerald-500"/> Today, 09:41 AM
            </p>
          </div>
          <button 
            onClick={handleSave}
            className={`
              flex items-center gap-2 px-6 py-2.5 rounded-lg text-white font-medium transition-all shadow-lg
              ${isSaving ? 'bg-emerald-600 scale-95' : 'bg-gray-900 hover:bg-gray-800 shadow-gray-200'}
            `}
          >
            {isSaving ? (
              <> <RefreshCw className="animate-spin" size={18} /> Saving... </>
            ) : (
              <> <Save size={18} /> Publish Changes </>
            )}
          </button>
        </div>
      </div>

      {/* --- TAB NAVIGATION --- */}
      <div className="bg-white p-1 rounded-xl border border-gray-200 inline-flex mb-6 shadow-sm">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`
              relative flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-medium transition-all z-10
              ${activeTab === tab.id ? 'text-indigo-600' : 'text-gray-500 hover:text-gray-700'}
            `}
          >
            {activeTab === tab.id && (
              <motion.div
                layoutId="activeTab"
                className="absolute inset-0 bg-indigo-50 rounded-lg -z-10 border border-indigo-100"
              />
            )}
            <tab.icon size={16} />
            {tab.label}
          </button>
        ))}
      </div>

      {/* --- MAIN CONTENT CARD --- */}
      <motion.div 
        layout
        className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden min-h-[600px] flex flex-col"
      >
        
        {/* Toolbar */}
        <div className="p-4 border-b border-gray-100 flex flex-col md:flex-row gap-4 justify-between items-center bg-gray-50/50">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search by Service Code or Name..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-sm shadow-sm"
            />
          </div>

          <div className="flex gap-2">
            <button 
              onClick={() => setShowBulk(!showBulk)}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-sm font-medium transition-colors
                ${showBulk ? 'bg-indigo-50 border-indigo-200 text-indigo-700' : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'}
              `}
            >
              <Calculator size={16} /> Bulk Adjust
            </button>
            <button className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50">
              <Filter size={16} /> Filter
            </button>
          </div>
        </div>

        {/* Bulk Tool (Conditional) */}
        <AnimatePresence>
          {showBulk && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="bg-indigo-50 border-b border-indigo-100 p-4"
            >
              <div className="flex items-center gap-4 text-sm">
                <span className="font-bold text-indigo-900 flex items-center gap-2">
                  <Calculator size={16}/> Price Inflation Tool
                </span>
                <div className="h-4 w-px bg-indigo-200"></div>
                <div className="flex items-center gap-2">
                  <span className="text-indigo-700">Increase rates for</span>
                  <select className="bg-white border border-indigo-200 rounded px-2 py-1 text-xs outline-none focus:border-indigo-500">
                    <option>All Services</option>
                    <option>Radiology</option>
                    <option>Consultations</option>
                  </select>
                  <span className="text-indigo-700">by</span>
                  <div className="relative w-20">
                    <input type="number" defaultValue="5" className="w-full pl-2 pr-6 py-1 border border-indigo-200 rounded text-xs" />
                    <span className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 text-xs">%</span>
                  </div>
                </div>
                <button className="ml-auto px-4 py-1.5 bg-indigo-600 text-white rounded text-xs font-bold hover:bg-indigo-700 transition">
                  Apply Projection
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Table Content */}
        <div className="flex-1 overflow-auto">
          {activeTab === 'rates' ? (
            <table className="w-full text-left">
              <thead className="bg-gray-50 sticky top-0 z-10 border-b border-gray-100">
                <tr>
                  <th className="p-4 text-xs font-bold text-gray-500 uppercase tracking-wider w-32">Code</th>
                  <th className="p-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Service Name</th>
                  <th className="p-4 text-xs font-bold text-gray-500 uppercase tracking-wider w-48">Standard Rate</th>
                  <th className="p-4 text-xs font-bold text-gray-500 uppercase tracking-wider w-40">Govt Cap</th>
                  <th className="p-4 text-xs font-bold text-gray-500 uppercase tracking-wider text-right">Audit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filteredServices.map((service) => (
                  <ServiceRow key={service.id} service={service} />
                ))}
              </tbody>
            </table>
          ) : (
            // Placeholder for other tabs to demonstrate structure
            <div className="flex flex-col items-center justify-center h-full text-gray-400 p-12">
               <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                 {activeTab === 'insurance' ? <Shield size={32} /> : <Percent size={32} />}
               </div>
               <h3 className="text-lg font-bold text-gray-800">
                 {activeTab === 'insurance' ? 'Insurance Provider Mappings' : 'Discount Rule Builder'}
               </h3>
               <p className="text-sm mt-2 max-w-sm text-center">
                 This module allows you to configure specific {activeTab === 'insurance' ? 'rate multipliers for TPA partners' : 'automatic discount triggers based on patient demographics'}.
               </p>
               <button className="mt-6 flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium hover:bg-gray-50 text-gray-600">
                 <Plus size={16} /> Configure New Rule
               </button>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-gray-100 bg-gray-50 text-xs text-gray-500 flex justify-between items-center">
          <span>Showing {filteredServices.length} entries</span>
          <div className="flex gap-2">
             <button className="hover:text-indigo-600">Previous</button>
             <span className="text-gray-300">|</span>
             <button className="hover:text-indigo-600">Next</button>
          </div>
        </div>

      </motion.div>
    </div>
  );
};

export default BillingRules;