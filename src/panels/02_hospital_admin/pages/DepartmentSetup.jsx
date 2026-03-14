import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutGrid, Plus, Bed, Users, 
  DollarSign, Settings, MoreVertical, 
  AlertTriangle, Search, Filter, 
  ArrowUpRight, Building2, Stethoscope
} from 'lucide-react';

// --- Mock Data ---
const INITIAL_WARDS = [
  { 
    id: 'w1', name: 'General Ward (Male)', department: 'General Medicine', type: 'General', 
    capacity: 20, occupied: 18, rate: 2000, status: 'Active', 
    maintenance: 0, gender: 'Male' 
  },
  { 
    id: 'w2', name: 'General Ward (Female)', department: 'General Medicine', type: 'General', 
    capacity: 20, occupied: 12, rate: 2000, status: 'Active', 
    maintenance: 1, gender: 'Female' 
  },
  { 
    id: 'w3', name: 'ICU - Cardiac', department: 'Cardiology', type: 'ICU', 
    capacity: 10, occupied: 9, rate: 15000, status: 'Critical', 
    maintenance: 0, gender: 'Mixed' 
  },
  { 
    id: 'w4', name: 'Private Suites - A', department: 'Premium Care', type: 'Private', 
    capacity: 8, occupied: 3, rate: 8500, status: 'Active', 
    maintenance: 2, gender: 'Mixed' 
  },
  { 
    id: 'w5', name: 'Pediatric Ward', department: 'Pediatrics', type: 'General', 
    capacity: 15, occupied: 14, rate: 2500, status: 'Active', 
    maintenance: 0, gender: 'Mixed' 
  },
  { 
    id: 'w6', name: 'Isolation Unit', department: 'Infectious Diseases', type: 'Isolation', 
    capacity: 5, occupied: 0, rate: 4000, status: 'Maintenance', 
    maintenance: 5, gender: 'Mixed' 
  },
];

// --- Sub-Components ---

const StatBadge = ({ icon: Icon, label, value, color }) => (
  <div className="flex items-center gap-3 bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex-1">
    <div className={`p-3 rounded-lg ${color} bg-opacity-10 text-opacity-100`}>
      <Icon size={20} className={color.replace('bg-', 'text-')} />
    </div>
    <div>
      <p className="text-xs text-gray-500 font-semibold uppercase">{label}</p>
      <p className="text-xl font-bold text-gray-900">{value}</p>
    </div>
  </div>
);

// Visualizes beds as small dots
const BedMatrix = ({ total, occupied, maintenance }) => {
  const beds = Array.from({ length: total }, (_, i) => {
    if (i < occupied) return 'occupied';
    if (i < occupied + maintenance) return 'maintenance';
    return 'free';
  });

  return (
    <div className="flex flex-wrap gap-1 max-w-[200px]">
      {beds.map((status, i) => (
        <div 
          key={i} 
          className={`
            w-2 h-2 rounded-full transition-all duration-300
            ${status === 'occupied' ? 'bg-indigo-500' : 
              status === 'maintenance' ? 'bg-amber-400' : 'bg-emerald-200'}
          `}
          title={`Bed ${i+1}: ${status}`}
        />
      ))}
    </div>
  );
};

const DepartmentSetup = () => {
  const [wards, setWards] = useState(INITIAL_WARDS);
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');

  // Derived Stats
  const stats = useMemo(() => {
    const totalBeds = wards.reduce((acc, w) => acc + w.capacity, 0);
    const totalOcc = wards.reduce((acc, w) => acc + w.occupied, 0);
    const totalRev = wards.reduce((acc, w) => acc + (w.occupied * w.rate), 0);
    return { totalBeds, totalOcc, totalRev };
  }, [wards]);

  const filteredWards = wards.filter(w => {
    const matchesFilter = filter === 'All' || w.type === filter;
    const matchesSearch = w.name.toLowerCase().includes(search.toLowerCase()) || 
                          w.department.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gray-50/50 p-6 font-sans text-gray-800">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Building2 className="text-indigo-600" /> Facility & Ward Management
          </h1>
          <p className="text-sm text-gray-500 mt-1">Configure physical layouts, pricing tiers, and bed allocation.</p>
        </div>
        <button className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 font-medium">
          <Plus size={18} /> Add New Ward
        </button>
      </div>

      {/* Stats Overview */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <StatBadge icon={Bed} label="Total Capacity" value={stats.totalBeds} color="bg-blue-500" />
        <StatBadge icon={Users} label="Current Occupancy" value={`${Math.round((stats.totalOcc/stats.totalBeds)*100)}%`} color="bg-indigo-500" />
        <StatBadge icon={DollarSign} label="Daily Revenue Run-rate" value={`₹${stats.totalRev.toLocaleString()}`} color="bg-emerald-500" />
        <StatBadge icon={AlertTriangle} label="Maintenance Mode" value={wards.reduce((acc, w) => acc + w.maintenance, 0)} color="bg-amber-500" />
      </div>

      {/* Filters & Search */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto">
          {['All', 'General', 'ICU', 'Private', 'Isolation'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`
                px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap
                ${filter === f ? 'bg-gray-900 text-white shadow-md' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}
              `}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="Search by Ward Name or Dept..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
          />
        </div>
      </div>

      {/* Ward Grid */}
      <motion.div 
        layout
        className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
      >
        <AnimatePresence>
          {filteredWards.map((ward) => {
            const occupancyRate = (ward.occupied / ward.capacity) * 100;
            const isFull = occupancyRate >= 90;

            return (
              <motion.div
                layout
                key={ward.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className={`
                  bg-white rounded-xl border transition-all duration-300 group
                  ${isFull ? 'border-red-200 shadow-red-50' : 'border-gray-200 hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-50'}
                `}
              >
                {/* Card Header */}
                <div className="p-5 border-b border-gray-50">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">
                        {ward.name}
                      </h3>
                      <p className="text-xs text-gray-500 flex items-center gap-1 mt-1">
                        <Building2 size={12}/> {ward.department}
                      </p>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <span className={`
                        px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider
                        ${ward.status === 'Active' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 
                          ward.status === 'Critical' ? 'bg-red-50 text-red-600 border border-red-100' : 
                          'bg-amber-50 text-amber-600 border border-amber-100'}
                      `}>
                        {ward.status}
                      </span>
                      {isFull && (
                        <span className="flex items-center gap-1 text-[10px] text-red-500 font-bold animate-pulse">
                          <AlertTriangle size={10} /> Overload
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5">
                  <div className="flex justify-between items-end mb-4">
                    <div>
                      <p className="text-xs text-gray-400 font-semibold uppercase mb-1">Visual Bed Map</p>
                      <BedMatrix total={ward.capacity} occupied={ward.occupied} maintenance={ward.maintenance} />
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-indigo-600">
                        {ward.occupied}<span className="text-gray-300 text-lg">/{ward.capacity}</span>
                      </p>
                      <p className="text-xs text-gray-500">Beds Occupied</p>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="w-full bg-gray-100 rounded-full h-1.5 mb-4 overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${occupancyRate}%` }}
                      className={`h-full rounded-full ${isFull ? 'bg-red-500' : 'bg-indigo-500'}`}
                    />
                  </div>

                  <div className="flex justify-between items-center text-sm">
                    <div className="flex items-center gap-1.5 text-gray-600 bg-gray-50 px-2 py-1 rounded">
                       <DollarSign size={14} className="text-gray-400" /> 
                       <span className="font-mono font-bold">₹{ward.rate}</span>/day
                    </div>
                    <div className="flex items-center gap-1.5 text-gray-500">
                       <Users size={14} /> {ward.gender}
                    </div>
                  </div>
                </div>

                {/* Card Footer Actions */}
                <div className="p-3 bg-gray-50/50 border-t border-gray-100 flex gap-2">
                  <button className="flex-1 py-2 text-xs font-semibold text-gray-700 bg-white border border-gray-200 rounded hover:bg-gray-50 transition-colors">
                    Edit Layout
                  </button>
                  <button className="flex-1 py-2 text-xs font-semibold text-indigo-600 bg-indigo-50 border border-indigo-100 rounded hover:bg-indigo-100 transition-colors flex items-center justify-center gap-1">
                    Manage Pricing <ArrowUpRight size={12}/>
                  </button>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>

    </div>
  );
};

export default DepartmentSetup;