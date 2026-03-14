import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BedDouble, Bed, ArrowRightLeft, Users, 
  Activity, Search, Plus, CheckCircle2, 
  AlertCircle, ArrowLeft, UserPlus, FileText,
  Clock, LogOut
} from 'lucide-react';

// --- Mock Data ---
const WARDS = [
  { id: 'w1', name: 'General Ward A', type: 'General', floor: '1st Floor' },
  { id: 'w2', name: 'Intensive Care Unit', type: 'ICU', floor: '2nd Floor' },
  { id: 'w3', name: 'Maternity Wing', type: 'Maternity', floor: '3rd Floor' },
  { id: 'w4', name: 'Pediatrics', type: 'General', floor: '3rd Floor' },
  { id: 'w5', name: 'Private Suites', type: 'VIP', floor: '4th Floor' },
];

// Generate mock beds for the wards
const generateBeds = () => {
  const beds = [];
  let bedId = 1;
  WARDS.forEach(ward => {
    const total = ward.type === 'ICU' ? 12 : ward.type === 'VIP' ? 8 : 24;
    for (let i = 1; i <= total; i++) {
      const rand = Math.random();
      let status = 'Available';
      let patient = null;

      if (rand > 0.4) {
        status = 'Occupied';
        patient = { 
          id: `PT-${Math.floor(1000 + Math.random() * 9000)}`, 
          name: ['Rajesh Kumar', 'Smriti Irani', 'Amit Patel', 'Neha Sharma', 'John Doe', 'Emily Chen'][Math.floor(Math.random() * 6)],
          admission: 'Oct 12, 2024'
        };
      } else if (rand < 0.1) {
        status = 'Maintenance';
      }

      beds.push({
        id: `B-${bedId++}`,
        wardId: ward.id,
        number: `${ward.name.charAt(0)}${ward.type === 'ICU' ? 'I' : ''}-${i.toString().padStart(2, '0')}`,
        status,
        patient,
        type: ward.type === 'VIP' ? 'Motorized Private' : 'Standard Medical'
      });
    }
  });
  return beds;
};

const INITIAL_BEDS = generateBeds();

// --- Sub-Components ---

const StatCard = ({ title, value, subtitle, icon: Icon, color }) => (
  <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-start gap-4 transition-all hover:shadow-md">
    <div className={`p-3 rounded-xl ${color} bg-opacity-10 shrink-0`}>
      <Icon size={22} className={color.replace('bg-', 'text-')} />
    </div>
    <div>
      <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider mb-1">{title}</p>
      <h3 className="text-2xl font-bold text-slate-900">{value}</h3>
      <p className="text-xs text-slate-400 mt-1">{subtitle}</p>
    </div>
  </div>
);

// --- Main Component ---

const BedManagement = () => {
  const [beds, setBeds] = useState(INITIAL_BEDS);
  const [activeWardId, setActiveWardId] = useState(WARDS[0].id);
  const [searchQuery, setSearchQuery] = useState('');
  const [bedFilter, setBedFilter] = useState('All');
  
  // Interaction State
  const [selectedBed, setSelectedBed] = useState(null);
  const [actionType, setActionType] = useState(null); // 'allocate' | 'transfer' | 'details'

  // --- Derived Data ---
  
  const stats = useMemo(() => {
    const total = beds.length;
    const occupied = beds.filter(b => b.status === 'Occupied').length;
    const available = beds.filter(b => b.status === 'Available').length;
    const maintenance = beds.filter(b => b.status === 'Maintenance').length;
    return { total, occupied, available, maintenance, occupancyRate: Math.round((occupied / (total - maintenance)) * 100) };
  }, [beds]);

  const activeWardBeds = useMemo(() => {
    return beds.filter(b => {
      const matchesWard = b.wardId === activeWardId;
      const matchesFilter = bedFilter === 'All' || b.status === bedFilter;
      const matchesSearch = b.number.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            (b.patient && b.patient.name.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesWard && matchesFilter && matchesSearch;
    });
  }, [beds, activeWardId, bedFilter, searchQuery]);

  const wardStats = useMemo(() => {
    const stats = {};
    WARDS.forEach(w => {
      const wBeds = beds.filter(b => b.wardId === w.id);
      stats[w.id] = {
        total: wBeds.length,
        occupied: wBeds.filter(b => b.status === 'Occupied').length,
        available: wBeds.filter(b => b.status === 'Available').length
      };
    });
    return stats;
  }, [beds]);

  // --- Action Handlers ---

  const handleBedClick = (bed) => {
    setSelectedBed(bed);
    setActionType(bed.status === 'Available' ? 'allocate' : 'details');
  };

  const closeActionPanel = () => {
    setSelectedBed(null);
    setActionType(null);
  };

  const handleTransfer = (e) => {
    e.preventDefault();
    // In a real app, update state here.
    alert(`Transfer initiated for ${selectedBed.patient.name}`);
    closeActionPanel();
  };

  const handleAllocate = (e) => {
    e.preventDefault();
    alert(`Bed ${selectedBed.number} allocated successfully.`);
    closeActionPanel();
  };

  // --- Renderers ---

  const renderBedGrid = () => (
    <motion.div key="grid" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col h-full">
      
      {/* Grid Toolbar */}
      <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900">{WARDS.find(w => w.id === activeWardId)?.name}</h2>
          <p className="text-sm text-slate-500 mt-1">Select a bed to manage allocation or transfer.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input 
              type="text" 
              placeholder="Search bed or patient..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 pr-3 py-2 bg-white border border-slate-200 rounded-lg outline-none focus:border-indigo-500 text-sm w-full sm:w-48 shadow-sm"
            />
          </div>
          <select 
            value={bedFilter} 
            onChange={(e) => setBedFilter(e.target.value)}
            className="py-2 pl-3 pr-8 bg-white border border-slate-200 rounded-lg outline-none focus:border-indigo-500 text-sm shadow-sm appearance-none cursor-pointer"
          >
            <option value="All">All Status</option>
            <option value="Available">Available</option>
            <option value="Occupied">Occupied</option>
            <option value="Maintenance">Maintenance</option>
          </select>
        </div>
      </div>

      {/* Actual Grid */}
      <div className="flex-1 overflow-y-auto p-6 bg-slate-50/30">
        <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4">
          <AnimatePresence>
            {activeWardBeds.map(bed => (
              <motion.button
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                key={bed.id}
                onClick={() => handleBedClick(bed)}
                className={`p-4 rounded-xl border text-left transition-all hover:shadow-md flex flex-col justify-between min-h-[120px] group
                  ${bed.status === 'Available' ? 'bg-white border-emerald-200 hover:border-emerald-400' : 
                    bed.status === 'Occupied' ? 'bg-indigo-50/50 border-indigo-200 hover:border-indigo-400' : 
                    'bg-slate-50 border-amber-200 opacity-80 cursor-not-allowed'}
                `}
                disabled={bed.status === 'Maintenance'}
              >
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2">
                    <Bed size={18} className={
                      bed.status === 'Available' ? 'text-emerald-500' : 
                      bed.status === 'Occupied' ? 'text-indigo-500' : 'text-amber-500'
                    } />
                    <span className="font-bold text-slate-800">{bed.number}</span>
                  </div>
                  <span className={`w-2.5 h-2.5 rounded-full ${
                    bed.status === 'Available' ? 'bg-emerald-500' : 
                    bed.status === 'Occupied' ? 'bg-indigo-500 animate-pulse' : 'bg-amber-500'
                  }`} />
                </div>
                
                <div className="mt-auto">
                  {bed.status === 'Occupied' ? (
                    <>
                      <p className="text-sm font-semibold text-indigo-900 truncate">{bed.patient.name}</p>
                      <p className="text-[10px] text-indigo-600 font-medium uppercase mt-0.5">{bed.patient.id}</p>
                    </>
                  ) : bed.status === 'Available' ? (
                    <p className="text-xs font-medium text-emerald-600 flex items-center gap-1 group-hover:text-emerald-700">
                      <Plus size={14}/> Allocate Bed
                    </p>
                  ) : (
                    <p className="text-xs font-medium text-amber-600 flex items-center gap-1">
                      <AlertCircle size={14}/> Maintenance
                    </p>
                  )}
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </div>

        {activeWardBeds.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-slate-500 py-12">
            <BedDouble size={32} className="text-slate-300 mb-3" />
            <p className="font-medium">No beds found matching your filters.</p>
          </div>
        )}
      </div>
    </motion.div>
  );

  const renderActionPanel = () => {
    const isOccupied = selectedBed.status === 'Occupied';

    return (
      <motion.div key="action" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="flex flex-col h-full bg-white">
        
        {/* Action Header */}
        <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div className="flex items-center gap-4">
            <button onClick={closeActionPanel} className="p-2 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors text-slate-600">
              <ArrowLeft size={18}/>
            </button>
            <div>
              <h2 className="text-xl font-bold text-slate-900">Bed {selectedBed.number}</h2>
              <p className="text-sm text-slate-500 mt-0.5">{WARDS.find(w => w.id === selectedBed.wardId)?.name} • {selectedBed.type}</p>
            </div>
          </div>
          <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide border ${
            isOccupied ? 'bg-indigo-50 text-indigo-700 border-indigo-200' : 'bg-emerald-50 text-emerald-700 border-emerald-200'
          }`}>
            {selectedBed.status}
          </span>
        </div>

        {/* Content Area */}
        <div className="p-6 sm:p-8 flex-1 overflow-y-auto">
          <div className="max-w-xl mx-auto space-y-8">

            {/* If Occupied: Show Patient Info & Transfer Options */}
            {isOccupied && actionType === 'details' && (
              <div className="space-y-6">
                <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-indigo-200 flex items-center justify-center text-indigo-700 font-bold text-lg shrink-0">
                    {selectedBed.patient.name.split(' ').map(n=>n[0]).join('')}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-indigo-900">{selectedBed.patient.name}</h3>
                    <p className="text-sm text-indigo-700 font-medium">{selectedBed.patient.id}</p>
                    <div className="flex items-center gap-4 mt-3 text-xs text-indigo-600 font-medium">
                      <span className="flex items-center gap-1.5"><Clock size={14}/> Admitted: {selectedBed.patient.admission}</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <button onClick={() => setActionType('transfer')} className="p-4 border border-slate-200 rounded-xl hover:border-indigo-400 hover:shadow-md transition-all flex flex-col items-center justify-center gap-2 group text-slate-700 hover:text-indigo-600 bg-white">
                    <ArrowRightLeft size={24} className="text-slate-400 group-hover:text-indigo-500 transition-colors"/>
                    <span className="font-bold text-sm">Initiate Transfer</span>
                  </button>
                  <button className="p-4 border border-slate-200 rounded-xl hover:border-rose-400 hover:shadow-md transition-all flex flex-col items-center justify-center gap-2 group text-slate-700 hover:text-rose-600 bg-white">
                    <LogOut size={24} className="text-slate-400 group-hover:text-rose-500 transition-colors"/>
                    <span className="font-bold text-sm">Discharge Patient</span>
                  </button>
                </div>
              </div>
            )}

            {/* Transfer Form */}
            {actionType === 'transfer' && (
              <form onSubmit={handleTransfer} className="space-y-6">
                <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                  <ArrowRightLeft className="text-indigo-500"/> Transfer Request
                </h3>
                
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-sm font-semibold text-slate-700">Target Ward *</label>
                    <select className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all text-sm appearance-none" required>
                      <option value="" disabled selected>Select destination ward...</option>
                      {WARDS.filter(w => w.id !== activeWardId).map(w => (
                        <option key={w.id} value={w.id}>{w.name} ({wardStats[w.id].available} Available)</option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-semibold text-slate-700">Reason for Transfer</label>
                    <textarea rows="3" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all text-sm resize-none"></textarea>
                  </div>
                </div>

                <div className="pt-4 flex justify-end gap-3">
                  <button type="button" onClick={() => setActionType('details')} className="px-5 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl text-sm font-medium hover:bg-slate-50 transition-colors">Cancel</button>
                  <button type="submit" className="px-5 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-medium hover:bg-indigo-700 transition-colors shadow-md shadow-indigo-200">Request Transfer</button>
                </div>
              </form>
            )}

            {/* Allocate Form */}
            {actionType === 'allocate' && (
              <form onSubmit={handleAllocate} className="space-y-6">
                 <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                  <UserPlus className="text-emerald-500"/> Allocate Patient
                </h3>

                <div className="space-y-4 bg-slate-50 p-5 rounded-xl border border-slate-100">
                  <div className="space-y-1.5">
                    <label className="text-sm font-semibold text-slate-700">Search Patient ID or Name *</label>
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                      <input type="text" placeholder="e.g., PT-8492" className="w-full pl-9 px-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all text-sm shadow-sm" required />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-semibold text-slate-700">Attending Doctor</label>
                    <input type="text" placeholder="Dr. Name" className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all text-sm shadow-sm" />
                  </div>
                </div>

                <div className="pt-4 flex justify-end gap-3">
                  <button type="button" onClick={closeActionPanel} className="px-5 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl text-sm font-medium hover:bg-slate-50 transition-colors">Cancel</button>
                  <button type="submit" className="px-5 py-2.5 bg-emerald-600 text-white rounded-xl text-sm font-medium hover:bg-emerald-700 transition-colors shadow-md shadow-emerald-200">Confirm Allocation</button>
                </div>
              </form>
            )}

          </div>
        </div>
      </motion.div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Bed Management</h1>
          <p className="text-slate-500 text-sm mt-1">Monitor capacity, allocate patients, and manage ward transfers.</p>
        </div>
        <button className="px-5 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-medium hover:bg-indigo-700 transition-colors shadow-md shadow-indigo-200 flex items-center gap-2">
          <Activity size={18} /> Daily Capacity Report
        </button>
      </div>

      {/* KPI STATS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Total Capacity" value={stats.total} subtitle="Across all wards" icon={BedDouble} color="bg-blue-500" />
        <StatCard title="Overall Occupancy" value={`${stats.occupancyRate}%`} subtitle={`${stats.occupied} beds currently in use`} icon={Users} color="bg-indigo-500" />
        <StatCard title="Available Now" value={stats.available} subtitle="Ready for admission" icon={CheckCircle2} color="bg-emerald-500" />
        <StatCard title="Maintenance" value={stats.maintenance} subtitle="Cleaning or repair" icon={AlertCircle} color="bg-amber-500" />
      </div>

      {/* MASTER-DETAIL LAYOUT */}
      <div className="flex flex-col lg:flex-row gap-6">
        
        {/* LEFT PANEL: Ward Directory */}
        <div className="w-full lg:w-80 flex-shrink-0 flex flex-col gap-4">
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm flex-1 flex flex-col min-h-[500px]">
            <div className="px-4 py-4 border-b border-slate-100 bg-slate-50 flex justify-between items-center">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Ward Directory</span>
            </div>
            
            <div className="flex-1 overflow-y-auto custom-scrollbar p-3 space-y-2">
              {WARDS.map(ward => {
                const isActive = activeWardId === ward.id;
                const wStats = wardStats[ward.id];
                const occupancyPct = Math.round((wStats.occupied / wStats.total) * 100);
                
                return (
                  <button
                    key={ward.id}
                    onClick={() => { setActiveWardId(ward.id); closeActionPanel(); }}
                    className={`w-full text-left p-4 rounded-xl transition-all flex flex-col gap-3 ${
                      isActive ? 'bg-indigo-50 border border-indigo-200 shadow-sm' : 'bg-white border border-slate-100 hover:border-indigo-100 hover:shadow-sm'
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className={`font-bold text-sm ${isActive ? 'text-indigo-900' : 'text-slate-800'}`}>{ward.name}</h3>
                        <p className="text-xs text-slate-500 mt-0.5">{ward.floor} • {ward.type}</p>
                      </div>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        occupancyPct > 85 ? 'bg-rose-100 text-rose-700' : 'bg-emerald-100 text-emerald-700'
                      }`}>
                        {wStats.available} Free
                      </span>
                    </div>

                    {/* Mini Progress Bar */}
                    <div className="w-full">
                      <div className="flex justify-between text-[10px] font-semibold text-slate-500 mb-1">
                        <span>Occupancy</span>
                        <span>{occupancyPct}%</span>
                      </div>
                      <div className="w-full bg-slate-200/50 rounded-full h-1.5 overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${occupancyPct > 85 ? 'bg-rose-500' : 'bg-indigo-500'}`} 
                          style={{ width: `${occupancyPct}%` }}
                        />
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* RIGHT PANEL: Bed Grid & Actions */}
        <div className="flex-1 bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col min-h-[600px] overflow-hidden relative">
          <AnimatePresence mode="wait">
            {selectedBed ? renderActionPanel() : renderBedGrid()}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
};

export default BedManagement;