import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Bed, Search, Filter, CheckCircle2, 
  Clock, AlertCircle, User, RefreshCcw, 
  ChevronRight, ArrowLeft, LayoutGrid, 
  List, MoreVertical, ShieldAlert, DoorOpen
} from 'lucide-react';

// --- Mock Data ---
const WARD_INFO = {
  name: "Medical Ward 4B",
  total: 24,
  occupied: 18,
  cleaning: 2,
  maintenance: 1,
  available: 3
};

const INITIAL_BEDS = [
  { id: 'B-01', status: 'Occupied', patient: 'James Wilson', uhid: 'UHID-8842', since: 'Mar 10' },
  { id: 'B-02', status: 'Available', patient: null, uhid: null, since: null },
  { id: 'B-03', status: 'Cleaning', patient: null, uhid: null, since: '15 mins ago' },
  { id: 'B-04', status: 'Occupied', patient: 'Maria Garcia', uhid: 'UHID-9051', since: 'Mar 12' },
  { id: 'B-05', status: 'Maintenance', patient: null, uhid: null, since: '2 days ago' },
  { id: 'B-06', status: 'Occupied', patient: 'Robert Chen', uhid: 'UHID-1120', since: 'Mar 08' },
  { id: 'B-07', status: 'Available', patient: null, uhid: null, since: null },
  { id: 'B-08', status: 'Occupied', patient: 'Sarah Miller', uhid: 'UHID-5540', since: 'Mar 13' },
];

// --- Sub-Components ---

const StatusIndicator = ({ status }) => {
  const configs = {
    'Available': 'bg-emerald-500',
    'Occupied': 'bg-indigo-600',
    'Cleaning': 'bg-amber-400',
    'Maintenance': 'bg-rose-500'
  };
  return <div className={`w-2 h-2 rounded-full ${configs[status] || 'bg-slate-300'}`} />;
};

const BedCard = ({ bed, isActive, onClick }) => {
  const getStyle = (status) => {
    switch(status) {
      case 'Occupied': return 'border-indigo-100 bg-white hover:border-indigo-400';
      case 'Available': return 'border-emerald-100 bg-emerald-50/30 hover:border-emerald-400';
      case 'Cleaning': return 'border-amber-100 bg-amber-50/30 hover:border-amber-400';
      case 'Maintenance': return 'border-rose-100 bg-rose-50/30 hover:border-rose-400';
      default: return 'border-slate-100 bg-white';
    }
  };

  return (
    <motion.button
      whileHover={{ y: -4 }}
      onClick={() => onClick(bed)}
      className={`p-5 rounded-[2rem] border-2 text-left transition-all relative overflow-hidden group ${getStyle(bed.status)} ${isActive ? 'ring-2 ring-indigo-600 ring-offset-2 shadow-lg' : 'shadow-sm'}`}
    >
      <div className="flex justify-between items-start mb-4">
        <div className={`p-2.5 rounded-xl ${bed.status === 'Occupied' ? 'bg-indigo-600 text-white' : 'bg-white text-slate-400 shadow-sm border border-slate-100'}`}>
          <Bed size={20} />
        </div>
        <StatusIndicator status={bed.status} />
      </div>

      <h3 className="font-black text-xl text-slate-900">{bed.id}</h3>
      
      <div className="mt-4 min-h-[40px]">
        {bed.status === 'Occupied' ? (
          <div>
            <p className="text-sm font-bold text-slate-800 truncate">{bed.patient}</p>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">{bed.uhid}</p>
          </div>
        ) : (
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{bed.status}</p>
        )}
      </div>

      {/* Decorative background icon */}
      <Bed size={80} className="absolute -bottom-4 -right-4 opacity-[0.03] rotate-12 group-hover:scale-110 transition-transform" />
    </motion.button>
  );
};

// --- Main Page Component ---

const BedManagement = () => {
  const [beds, setBeds] = useState(INITIAL_BEDS);
  const [selectedBed, setSelectedBed] = useState(null);
  const [filter, setFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredBeds = useMemo(() => {
    return beds.filter(b => {
      const matchesSearch = b.id.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            (b.patient && b.patient.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesFilter = filter === 'All' || b.status === filter;
      return matchesSearch && matchesFilter;
    });
  }, [beds, searchQuery, filter]);

  const updateStatus = (newStatus) => {
    if (!selectedBed) return;
    setBeds(beds.map(b => b.id === selectedBed.id ? { ...b, status: newStatus } : b));
    setSelectedBed({ ...selectedBed, status: newStatus });
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 max-w-[1400px] mx-auto">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Bed Management</h1>
          <p className="text-slate-500 text-sm font-medium flex items-center gap-2">
            <DoorOpen size={16} className="text-indigo-600"/> {WARD_INFO.name} • {WARD_INFO.total} Total Beds
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input 
              type="text" 
              placeholder="Search Bed or Patient..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-500/20 shadow-sm"
            />
          </div>
          <button className="p-2.5 bg-white border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50 shadow-sm">
            <RefreshCcw size={18} />
          </button>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto grid grid-cols-1 xl:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: Grid View (8 cols) */}
        <div className="xl:col-span-8 space-y-6">
          
          {/* Status Filters */}
          <div className="flex flex-wrap items-center gap-2 bg-white p-2 rounded-[1.5rem] border border-slate-200 shadow-sm w-fit">
            {['All', 'Available', 'Occupied', 'Cleaning', 'Maintenance'].map((t) => (
              <button
                key={t}
                onClick={() => setFilter(t)}
                className={`px-5 py-2 rounded-xl text-xs font-black uppercase tracking-tighter transition-all ${
                  filter === t ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            <AnimatePresence>
              {filteredBeds.map((bed) => (
                <BedCard 
                  key={bed.id} 
                  bed={bed} 
                  isActive={selectedBed?.id === bed.id}
                  onClick={setSelectedBed} 
                />
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* RIGHT COLUMN: Management Panel (4 cols) */}
        <div className="xl:col-span-4">
          <AnimatePresence mode="wait">
            {selectedBed ? (
              <motion.div
                key={selectedBed.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="bg-white rounded-[2.5rem] border border-slate-200 shadow-xl overflow-hidden sticky top-8"
              >
                <div className="p-8 bg-slate-900 text-white">
                  <div className="flex justify-between items-start mb-6">
                    <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center text-indigo-400 font-black text-2xl border border-white/10">
                      {selectedBed.id}
                    </div>
                    <button onClick={() => setSelectedBed(null)} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                      <ArrowLeft size={20} />
                    </button>
                  </div>
                  <h2 className="text-2xl font-black italic">Bed Context</h2>
                  <div className="mt-4 flex items-center gap-3">
                    <span className="text-[10px] font-black uppercase bg-indigo-500 px-2 py-1 rounded">Current Status</span>
                    <span className="text-sm font-bold text-indigo-200">{selectedBed.status}</span>
                  </div>
                </div>

                <div className="p-8 space-y-8">
                  {/* Patient Info (if occupied) */}
                  {selectedBed.status === 'Occupied' ? (
                    <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600">
                          <User size={20} />
                        </div>
                        <div>
                          <p className="text-sm font-black text-slate-900">{selectedBed.patient}</p>
                          <p className="text-xs text-slate-400 font-bold">{selectedBed.uhid}</p>
                        </div>
                      </div>
                      <div className="flex justify-between text-xs font-bold text-slate-500 uppercase">
                        <span>Admitted Since</span>
                        <span className="text-slate-900">{selectedBed.since}</span>
                      </div>
                    </div>
                  ) : (
                    <div className="p-6 text-center border-2 border-dashed border-slate-100 rounded-3xl">
                      <AlertCircle className="mx-auto text-slate-200 mb-2" size={32} />
                      <p className="text-sm font-bold text-slate-400 uppercase">No Active Patient</p>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="space-y-4">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2">Update Bed Status</p>
                    <div className="grid grid-cols-1 gap-2">
                      <button 
                        onClick={() => updateStatus('Available')}
                        className={`w-full py-3 px-6 rounded-2xl font-bold text-sm flex items-center justify-between border-2 transition-all ${selectedBed.status === 'Available' ? 'bg-emerald-50 border-emerald-500 text-emerald-700' : 'bg-white border-slate-100 hover:border-emerald-200'}`}
                      >
                        Available <CheckCircle2 size={16} />
                      </button>
                      <button 
                        onClick={() => updateStatus('Cleaning')}
                        className={`w-full py-3 px-6 rounded-2xl font-bold text-sm flex items-center justify-between border-2 transition-all ${selectedBed.status === 'Cleaning' ? 'bg-amber-50 border-amber-500 text-amber-700' : 'bg-white border-slate-100 hover:border-amber-200'}`}
                      >
                        Mark for Cleaning <Clock size={16} />
                      </button>
                      <button 
                        onClick={() => updateStatus('Maintenance')}
                        className={`w-full py-3 px-6 rounded-2xl font-bold text-sm flex items-center justify-between border-2 transition-all ${selectedBed.status === 'Maintenance' ? 'bg-rose-50 border-rose-500 text-rose-700' : 'bg-white border-slate-100 hover:border-rose-200'}`}
                      >
                        Maintenance Mode <ShieldAlert size={16} />
                      </button>
                    </div>
                  </div>

                  <div className="pt-4">
                     <button className="w-full py-4 bg-slate-900 text-white rounded-2xl font-black text-sm shadow-lg hover:bg-slate-800 transition-all flex items-center justify-center gap-2">
                        Assign New Patient <ChevronRight size={18}/>
                     </button>
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="hidden xl:flex h-[600px] flex-col items-center justify-center bg-slate-100/50 rounded-[2.5rem] border-2 border-dashed border-slate-200 text-center p-12">
                 <LayoutGrid size={48} className="text-slate-200 mb-4" />
                 <h3 className="text-slate-400 font-bold uppercase tracking-widest">Select a bed</h3>
                 <p className="text-slate-300 text-sm mt-2">Click on any bed card in the ward to manage status or assignments.</p>
              </div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
};

export default BedManagement;