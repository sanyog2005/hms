import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, Plus, FileSpreadsheet, 
  Stethoscope, Bed, Beaker, 
  Activity, Zap, MoreVertical, 
  Edit3, Save, RotateCcw,
  TrendingUp, Check, X
} from 'lucide-react';

// --- Mock Data ---
const CATEGORIES = [
  { id: 'opd', name: 'OPD Consultation', icon: Stethoscope, count: 12 },
  { id: 'room', name: 'Room & Boarding', icon: Bed, count: 8 },
  { id: 'lab', name: 'Diagnostics & Lab', icon: Beaker, count: 156 },
  { id: 'proc', name: 'General Procedures', icon: Activity, count: 45 },
  { id: 'ems', name: 'Ambulance / EMS', icon: Zap, count: 5 },
];

const INITIAL_SERVICES = [
  { id: 'SRV_001', code: 'CON_GEN', name: 'General Consultation', category: 'opd', baseRate: 500, insuranceRate: 800, effective: '01-Apr-2024', active: true },
  { id: 'SRV_002', code: 'CON_SPEC', name: 'Specialist Consultation', category: 'opd', baseRate: 1200, insuranceRate: 1500, effective: '01-Apr-2024', active: true },
  { id: 'SRV_003', code: 'CON_ER', name: 'Emergency / Night Duty', category: 'opd', baseRate: 2000, insuranceRate: 2500, effective: '01-Apr-2024', active: true },
  
  { id: 'SRV_101', code: 'ROOM_GEN', name: 'General Ward Bed', category: 'room', baseRate: 2500, insuranceRate: 3500, effective: '01-Jan-2024', active: true },
  { id: 'SRV_102', code: 'ROOM_PVT', name: 'Private Room (AC)', category: 'room', baseRate: 6500, insuranceRate: 8500, effective: '01-Jan-2024', active: true },
  { id: 'SRV_103', code: 'ROOM_ICU', name: 'ICU / CCU Bed', category: 'room', baseRate: 12000, insuranceRate: 15000, effective: '01-Jan-2024', active: true },
  
  { id: 'SRV_201', code: 'LAB_CBC', name: 'Complete Blood Count (CBC)', category: 'lab', baseRate: 350, insuranceRate: 550, effective: '01-Mar-2024', active: true },
  { id: 'SRV_202', code: 'LAB_LFT', name: 'Liver Function Test', category: 'lab', baseRate: 800, insuranceRate: 1100, effective: '01-Mar-2024', active: true },
  { id: 'SRV_203', code: 'LAB_LIP', name: 'Lipid Profile', category: 'lab', baseRate: 950, insuranceRate: 1200, effective: '01-Mar-2024', active: false },
];

const RateMaster = () => {
  const [activeCategory, setActiveCategory] = useState('opd');
  const [services, setServices] = useState(INITIAL_SERVICES);
  const [search, setSearch] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [tempRates, setTempRates] = useState({}); // Stores changes before saving
  const [bulkMode, setBulkMode] = useState(false);

  // Filter Logic
  const filteredServices = useMemo(() => {
    return services.filter(s => 
      s.category === activeCategory && 
      (s.name.toLowerCase().includes(search.toLowerCase()) || s.code.toLowerCase().includes(search.toLowerCase()))
    );
  }, [services, activeCategory, search]);

  // Inline Editing Handlers
  const handleEditClick = (service) => {
    setEditingId(service.id);
    setTempRates({ base: service.baseRate, ins: service.insuranceRate });
  };

  const handleSave = (id) => {
    setServices(prev => prev.map(s => 
      s.id === id ? { ...s, baseRate: Number(tempRates.base), insuranceRate: Number(tempRates.ins) } : s
    ));
    setEditingId(null);
  };

  // Bulk Update Simulation
  const applyInflation = () => {
    const PERCENT = 1.10; // 10% increase
    setServices(prev => prev.map(s => 
      s.category === activeCategory 
        ? { ...s, baseRate: Math.round(s.baseRate * PERCENT), insuranceRate: Math.round(s.insuranceRate * PERCENT) }
        : s
    ));
    setBulkMode(false);
  };

  return (
    <div className="min-h-screen bg-gray-50/50 p-6 flex flex-col md:flex-row gap-6 font-sans text-gray-800">
      
      {/* --- SIDEBAR: CATEGORIES --- */}
      <div className="w-full md:w-64 flex-shrink-0 space-y-2">
        <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4 px-2">Service Categories</h2>
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`
              w-full flex items-center justify-between p-3 rounded-lg text-sm font-medium transition-all
              ${activeCategory === cat.id 
                ? 'bg-white shadow-md text-indigo-600 border border-indigo-50 ring-1 ring-indigo-500/10' 
                : 'text-gray-600 hover:bg-white hover:shadow-sm'}
            `}
          >
            <div className="flex items-center gap-3">
              <div className={`p-1.5 rounded-md ${activeCategory === cat.id ? 'bg-indigo-100' : 'bg-gray-100'}`}>
                <cat.icon size={16} />
              </div>
              {cat.name}
            </div>
            {activeCategory === cat.id && (
              <motion.div layoutId="active-dot" className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
            )}
          </button>
        ))}

        {/* Promo Card in Sidebar */}
        <div className="mt-8 bg-gradient-to-br from-indigo-600 to-purple-700 rounded-xl p-4 text-white shadow-lg">
          <TrendingUp className="mb-2 opacity-80" size={20} />
          <h3 className="font-bold text-sm">Revenue Insight</h3>
          <p className="text-xs text-indigo-100 mt-1 leading-relaxed">
            Room rent revenue is down 5% this month. Consider revising Ward rates.
          </p>
        </div>
      </div>

      {/* --- MAIN CONTENT --- */}
      <div className="flex-1 flex flex-col h-[calc(100vh-3rem)]">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Hospital Rate Card</h1>
            <p className="text-sm text-gray-500 mt-1">Manage standard and insurance pricing tiers.</p>
          </div>
          
          <div className="flex gap-2">
            <button 
              onClick={() => setBulkMode(!bulkMode)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all border
                ${bulkMode 
                  ? 'bg-amber-50 text-amber-700 border-amber-200 shadow-sm' 
                  : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'}
              `}
            >
              <TrendingUp size={16} /> {bulkMode ? 'Cancel Bulk Update' : 'Bulk Revise Rates'}
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition shadow-lg shadow-indigo-200 text-sm font-medium">
              <Plus size={16} /> Add Service
            </button>
          </div>
        </div>

        {/* Bulk Update Banner (Conditional) */}
        <AnimatePresence>
          {bulkMode && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="mb-6 overflow-hidden"
            >
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="bg-amber-100 p-2 rounded-full text-amber-600">
                    <TrendingUp size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-amber-900 text-sm">Apply Inflation Adjustment</h3>
                    <p className="text-xs text-amber-700">This will increase ALL <strong>{CATEGORIES.find(c=>c.id===activeCategory)?.name}</strong> rates by 10%.</p>
                  </div>
                </div>
                <button 
                  onClick={applyInflation}
                  className="px-4 py-2 bg-amber-600 text-white rounded-md text-xs font-bold hover:bg-amber-700 transition"
                >
                  Confirm +10% Hike
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Filters & Search */}
        <div className="bg-white p-4 rounded-t-xl border border-gray-200 border-b-0 flex items-center gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search service name or code..." 
              className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-sm"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-lg border border-transparent hover:border-gray-200 transition">
             <FileSpreadsheet size={20} />
          </button>
        </div>

        {/* Table Area */}
        <div className="bg-white border border-gray-200 rounded-b-xl shadow-sm flex-1 overflow-hidden flex flex-col">
          <div className="overflow-y-auto flex-1">
            <table className="w-full text-left border-collapse">
              <thead className="bg-gray-50 sticky top-0 z-10">
                <tr className="text-xs uppercase text-gray-500 font-semibold tracking-wider border-b border-gray-200">
                  <th className="p-4 w-16">Status</th>
                  <th className="p-4">Service Details</th>
                  <th className="p-4 w-40 text-right">Base Rate (Cash)</th>
                  <th className="p-4 w-40 text-right">TPA / Insurance</th>
                  <th className="p-4 w-32 text-right">Last Updated</th>
                  <th className="p-4 w-16"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                <AnimatePresence>
                  {filteredServices.map((service, idx) => (
                    <motion.tr 
                      key={service.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      className={`group hover:bg-gray-50/50 transition-colors ${!service.active ? 'opacity-60 bg-gray-50' : ''}`}
                    >
                      {/* Active Toggle */}
                      <td className="p-4">
                        <div className={`
                          w-8 h-4 rounded-full p-0.5 transition-colors duration-300 cursor-pointer
                          ${service.active ? 'bg-emerald-500' : 'bg-gray-300'}
                        `}>
                          <div className={`
                            w-3 h-3 bg-white rounded-full shadow-sm transition-transform duration-300
                            ${service.active ? 'translate-x-4' : 'translate-x-0'}
                          `} />
                        </div>
                      </td>

                      {/* Service Info */}
                      <td className="p-4">
                        <p className="font-semibold text-gray-800 text-sm">{service.name}</p>
                        <span className="text-[10px] font-mono text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded border border-gray-200">
                          {service.code}
                        </span>
                      </td>

                      {/* Base Rate Editable Cell */}
                      <td className="p-4 text-right">
                        {editingId === service.id ? (
                          <div className="flex items-center justify-end">
                            <input 
                              type="number" 
                              value={tempRates.base}
                              onChange={(e) => setTempRates({...tempRates, base: e.target.value})}
                              className="w-24 p-1 text-right text-sm border border-indigo-300 rounded focus:ring-2 focus:ring-indigo-500 outline-none"
                              autoFocus
                            />
                          </div>
                        ) : (
                          <span className="font-mono text-sm font-medium text-gray-700">
                            ₹{service.baseRate.toLocaleString()}
                          </span>
                        )}
                      </td>

                      {/* Insurance Rate Editable Cell */}
                      <td className="p-4 text-right">
                        {editingId === service.id ? (
                          <div className="flex items-center justify-end">
                            <input 
                              type="number" 
                              value={tempRates.ins}
                              onChange={(e) => setTempRates({...tempRates, ins: e.target.value})}
                              className="w-24 p-1 text-right text-sm border border-indigo-300 rounded focus:ring-2 focus:ring-indigo-500 outline-none"
                            />
                          </div>
                        ) : (
                          <span className="font-mono text-sm font-medium text-indigo-600 bg-indigo-50 px-2 py-1 rounded">
                            ₹{service.insuranceRate.toLocaleString()}
                          </span>
                        )}
                      </td>

                      {/* Effective Date */}
                      <td className="p-4 text-right text-xs text-gray-500 tabular-nums">
                        {service.effective}
                      </td>

                      {/* Action Buttons */}
                      <td className="p-4 text-right">
                        {editingId === service.id ? (
                          <div className="flex gap-2 justify-end">
                             <button onClick={() => handleSave(service.id)} className="p-1.5 bg-emerald-100 text-emerald-600 rounded hover:bg-emerald-200 transition">
                               <Check size={14} />
                             </button>
                             <button onClick={() => setEditingId(null)} className="p-1.5 bg-red-100 text-red-600 rounded hover:bg-red-200 transition">
                               <X size={14} />
                             </button>
                          </div>
                        ) : (
                          <button 
                            onClick={() => handleEditClick(service)}
                            className="p-1.5 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded transition opacity-0 group-hover:opacity-100"
                          >
                            <Edit3 size={16} />
                          </button>
                        )}
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>

                {filteredServices.length === 0 && (
                   <tr>
                     <td colSpan="6" className="p-12 text-center text-gray-400">
                       <Search className="mx-auto mb-2 opacity-50" size={32} />
                       No services found in this category.
                     </td>
                   </tr>
                )}
              </tbody>
            </table>
          </div>
          
          {/* Footer Stats */}
          <div className="p-3 bg-gray-50 border-t border-gray-200 text-xs text-gray-500 flex justify-between items-center">
             <span>Showing {filteredServices.length} items in {CATEGORIES.find(c=>c.id === activeCategory)?.name}</span>
             <span className="flex items-center gap-1"><RotateCcw size={10}/> Last synced: 10 mins ago</span>
          </div>
        </div>

      </div>
    </div>
  );
};

export default RateMaster;