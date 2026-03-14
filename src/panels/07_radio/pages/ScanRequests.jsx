import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CalendarClock, Search, Filter, AlertCircle, 
  CheckCircle2, Clock, User, Stethoscope, 
  FileText, Activity, ChevronRight, Calendar,
  Monitor, Info, X
} from 'lucide-react';

// --- Mock Data ---
const SCAN_ORDERS = [
  { 
    id: 'REQ-8801', patient: 'Vikram Malhotra', uhid: 'UHID-3391', 
    scanType: 'MRI Brain w/ Contrast', modality: 'MRI', priority: 'STAT', 
    doctor: 'Dr. Rahul Verma', requestedAt: 'Today, 09:15 AM', status: 'Unscheduled',
    notes: 'Rule out acute hemorrhagic stroke. Patient is currently in ER.'
  },
  { 
    id: 'REQ-8802', patient: 'Ananya Joshi', uhid: 'UHID-7721', 
    scanType: 'USG Whole Abdomen', modality: 'Ultrasound', priority: 'Routine', 
    doctor: 'Dr. Priya Singh', requestedAt: 'Today, 10:30 AM', status: 'Unscheduled',
    notes: 'Evaluate for suspected gallstones. Right upper quadrant pain.'
  },
  { 
    id: 'REQ-8803', patient: 'David D Souza', uhid: 'UHID-2204', 
    scanType: 'CT Thorax (HRCT)', modality: 'CT Scan', priority: 'Urgent', 
    doctor: 'Dr. Sarah Jenkins', requestedAt: 'Yesterday, 04:45 PM', status: 'Unscheduled',
    notes: 'Post-op respiratory distress. Check for pulmonary embolism.'
  },
  { 
    id: 'REQ-8804', patient: 'Smriti Irani', uhid: 'UHID-1120', 
    scanType: 'X-Ray Knee AP/LAT', modality: 'X-Ray', priority: 'Routine', 
    doctor: 'Dr. Vikram Das', requestedAt: 'Today, 11:00 AM', status: 'Unscheduled',
    notes: 'Follow-up for ACL reconstruction.'
  },
];

const MACHINES = {
  'MRI': ['MRI Room 1 (Siemens 3T)', 'MRI Room 2 (GE 1.5T)'],
  'CT Scan': ['CT Room A (128-Slice)', 'CT Room B (64-Slice)'],
  'Ultrasound': ['USG Room 1', 'USG Room 2', 'Portable USG (Ward)'],
  'X-Ray': ['Digital X-Ray 1', 'Digital X-Ray 2']
};

const PREP_INSTRUCTIONS = [
  'Fasting for 8 hours required',
  'Drink 1-2 Liters of water 1hr prior',
  'Remove all metallic objects/jewelry',
  'Creatinine blood test required before contrast'
];

// --- Sub-Components ---

const StatCard = ({ title, value, subtitle, icon: Icon, color }) => (
  <div className="bg-white p-5 rounded-[2rem] border border-slate-100 shadow-sm flex items-start gap-4 transition-all hover:shadow-md">
    <div className={`p-3 rounded-2xl ${color} bg-opacity-10 shrink-0`}>
      <Icon size={24} className={color.replace('bg-', 'text-')} />
    </div>
    <div>
      <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">{title}</p>
      <h3 className="text-3xl font-black text-slate-900">{value}</h3>
      <p className="text-[10px] text-slate-400 font-bold uppercase mt-1">{subtitle}</p>
    </div>
  </div>
);

// --- Main Page Component ---

const ScanRequests = () => {
  const [filter, setFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeReqId, setActiveReqId] = useState(SCAN_ORDERS[0].id);
  const [isScheduling, setIsScheduling] = useState(false);
  const [scheduledOrders, setScheduledOrders] = useState([]);

  const activeReq = useMemo(() => SCAN_ORDERS.find(s => s.id === activeReqId), [activeReqId]);

  const filteredRequests = useMemo(() => {
    return SCAN_ORDERS.filter(req => !scheduledOrders.includes(req.id)).filter(s => {
      const matchesSearch = s.patient.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            s.scanType.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesFilter = filter === 'All' || s.priority === filter || s.modality === filter;
      return matchesSearch && matchesFilter;
    });
  }, [searchQuery, filter, scheduledOrders]);

  const handleSchedule = (e) => {
    e.preventDefault();
    setIsScheduling(true);
    setTimeout(() => {
      setIsScheduling(false);
      setScheduledOrders([...scheduledOrders, activeReqId]);
      setActiveReqId(null);
      alert(`Successfully scheduled ${activeReq.scanType} for ${activeReq.patient}.`);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800">
      
      {/* HEADER */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8 gap-4 max-w-[1400px] mx-auto">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Scan Requests & Scheduling</h1>
          <p className="text-slate-500 text-sm font-medium mt-1">Review incoming imaging orders and allocate radiology machine slots.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-5 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl text-sm font-bold shadow-sm hover:bg-slate-50 transition-all flex items-center gap-2">
            <Calendar size={18} /> View Master Calendar
          </button>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto">
        
        {/* KPI STATS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard title="Unscheduled" value={filteredRequests.length} subtitle="Requires Allocation" icon={CalendarClock} color="bg-amber-500" />
          <StatCard title="STAT Priority" value={filteredRequests.filter(r => r.priority === 'STAT').length} subtitle="Immediate Action" icon={AlertCircle} color="bg-rose-500" />
          <StatCard title="Scheduled Today" value={scheduledOrders.length + 12} subtitle="Confirmed Slots" icon={CheckCircle2} color="bg-emerald-500" />
          <StatCard title="Machine Utilization" value="84%" subtitle="Current Capacity" icon={Activity} color="bg-indigo-500" />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
          
          {/* LEFT COLUMN: Request Queue (5 cols) */}
          <div className="xl:col-span-5 space-y-6">
            
            {/* Filters & Search */}
            <div className="bg-white p-4 rounded-[2rem] border border-slate-200 shadow-sm space-y-4">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" placeholder="Search Patient, UHID, or Scan..." 
                  value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none text-sm transition-all font-medium"
                />
              </div>
              <div className="flex gap-2 overflow-x-auto pb-1 custom-scrollbar">
                {['All', 'STAT', 'Urgent', 'MRI', 'CT Scan'].map(t => (
                  <button 
                    key={t} onClick={() => setFilter(t)}
                    className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all shrink-0 ${
                      filter === t ? 'bg-indigo-600 text-white shadow-md' : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Queue List */}
            <div className="bg-white rounded-[2rem] border border-slate-200 shadow-sm overflow-hidden flex flex-col min-h-[500px]">
              <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
                <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Unscheduled Orders</span>
              </div>
              
              <div className="flex-1 overflow-y-auto custom-scrollbar p-3 space-y-2">
                <AnimatePresence>
                  {filteredRequests.map(req => {
                    const isActive = activeReqId === req.id;
                    return (
                      <motion.button
                        key={req.id}
                        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }}
                        onClick={() => setActiveReqId(req.id)}
                        className={`w-full text-left p-4 rounded-2xl transition-all flex items-start justify-between border-2 group ${
                          isActive ? 'bg-indigo-50/50 border-indigo-600 shadow-sm ring-2 ring-indigo-50' : 'bg-white border-slate-100 hover:border-indigo-200 hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-start gap-4">
                          <div className={`p-3 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                            isActive ? 'bg-indigo-600 text-white shadow-md' : 
                            req.priority === 'STAT' ? 'bg-rose-50 text-rose-600' : 'bg-slate-100 text-slate-500'
                          }`}>
                            <Activity size={20}/>
                          </div>
                          <div>
                            <div className="flex items-center gap-2 mb-0.5">
                              <h3 className={`font-black text-sm ${isActive ? 'text-indigo-900' : 'text-slate-900'}`}>{req.patient}</h3>
                              {req.priority === 'STAT' && <span className={`text-[8px] font-black px-1.5 py-0.5 rounded uppercase ${isActive ? 'bg-rose-500 text-white' : 'bg-rose-100 text-rose-600 animate-pulse'}`}>STAT</span>}
                            </div>
                            <p className={`text-xs font-bold ${isActive ? 'text-indigo-600' : 'text-slate-600'} mb-1`}>{req.scanType}</p>
                            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">{req.doctor}</p>
                          </div>
                        </div>
                        <div className="text-right shrink-0 pl-2">
                          <span className={`inline-block mb-2 px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-wider border ${
                            req.priority === 'STAT' ? 'bg-rose-50 text-rose-600 border-rose-200' : 
                            req.priority === 'Urgent' ? 'bg-amber-50 text-amber-600 border-amber-200' : 'bg-slate-100 text-slate-500 border-slate-200'
                          }`}>
                            {req.priority}
                          </span>
                          <p className={`text-[10px] font-bold ${isActive ? 'text-indigo-400' : 'text-slate-400'}`}>Requested:<br/>{req.requestedAt.split(', ')[1]}</p>
                        </div>
                      </motion.button>
                    );
                  })}
                </AnimatePresence>
                {filteredRequests.length === 0 && (
                  <div className="py-20 text-center text-slate-400">
                    <CheckCircle2 size={40} className="mx-auto mb-3 opacity-20" />
                    <p className="font-bold">Queue is empty!</p>
                    <p className="text-xs">All current orders have been scheduled.</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Scheduling Workspace (7 cols) */}
          <div className="xl:col-span-7">
            <AnimatePresence mode="wait">
              {activeReq ? (
                <motion.div
                  key={activeReq.id}
                  initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                  className="bg-white rounded-[2.5rem] border border-slate-200 shadow-xl overflow-hidden flex flex-col sticky top-8"
                >
                  {/* Context Header */}
                  <div className="p-8 bg-slate-900 text-white relative overflow-hidden">
                    <div className="relative z-10">
                      <div className="flex justify-between items-start mb-4">
                        <span className={`px-3 py-1 border rounded-lg text-[10px] font-black uppercase tracking-widest ${
                          activeReq.priority === 'STAT' ? 'bg-rose-500/20 text-rose-300 border-rose-500/30' : 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30'
                        }`}>
                          {activeReq.modality} ORDER
                        </span>
                        <span className="text-sm font-mono text-slate-400">{activeReq.id}</span>
                      </div>
                      
                      <h2 className="text-3xl font-black mb-2">{activeReq.patient}</h2>
                      
                      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-4 text-sm font-medium text-slate-300">
                         <span className="flex items-center gap-1.5"><User size={16} className="text-slate-500"/> {activeReq.uhid}</span>
                         <span className="flex items-center gap-1.5"><Stethoscope size={16} className="text-slate-500"/> {activeReq.doctor}</span>
                      </div>
                    </div>
                    {/* Background Graphic */}
                    <CalendarClock size={160} className="absolute -bottom-10 -right-10 text-white/5 rotate-12" />
                  </div>

                  <div className="p-8 bg-slate-50/50 flex-1 flex flex-col">
                    
                    {/* Clinical Details */}
                    <div className="bg-white border border-slate-200 p-5 rounded-2xl mb-8 shadow-sm">
                       <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">Scan Requested</p>
                       <p className="text-lg font-bold text-indigo-700 mb-4">{activeReq.scanType}</p>
                       
                       <div className="flex items-start gap-3 bg-amber-50 p-4 rounded-xl border border-amber-100">
                         <Info size={18} className="text-amber-500 shrink-0 mt-0.5" />
                         <div>
                           <p className="text-[10px] font-black text-amber-800 uppercase tracking-widest mb-1">Doctor's Indication</p>
                           <p className="text-sm text-amber-900 font-medium">"{activeReq.notes}"</p>
                         </div>
                       </div>
                    </div>

                    {/* Scheduling Form */}
                    <form onSubmit={handleSchedule} className="flex-1 flex flex-col">
                      <div className="flex items-center justify-between mb-6">
                         <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest">Assign Resource & Time</h3>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                        <div className="space-y-1.5 md:col-span-2">
                          <label className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2"><Monitor size={14}/> Select Machine / Room *</label>
                          <select required className="w-full p-3.5 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none text-sm font-bold text-slate-800 appearance-none">
                            <option value="">Select available {activeReq.modality} machine...</option>
                            {MACHINES[activeReq.modality]?.map(m => <option key={m} value={m}>{m}</option>)}
                          </select>
                        </div>
                        
                        <div className="space-y-1.5">
                          <label className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2"><Calendar size={14}/> Date *</label>
                          <input type="date" required className="w-full p-3.5 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none text-sm font-bold text-slate-800" />
                        </div>
                        
                        <div className="space-y-1.5">
                          <label className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2"><Clock size={14}/> Time Slot *</label>
                          <input type="time" required className="w-full p-3.5 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none text-sm font-bold text-slate-800" />
                        </div>

                        <div className="space-y-3 md:col-span-2 pt-2 border-t border-slate-200">
                          <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Patient Preparation Instructions</label>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {PREP_INSTRUCTIONS.map((inst, i) => (
                              <label key={i} className="flex items-center gap-3 p-3 bg-white border border-slate-200 rounded-xl cursor-pointer hover:bg-indigo-50 transition-colors has-[:checked]:border-indigo-500 has-[:checked]:bg-indigo-50/50">
                                <input type="checkbox" className="w-4 h-4 text-indigo-600 rounded border-slate-300" />
                                <span className="text-xs font-bold text-slate-700 leading-tight">{inst}</span>
                              </label>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Submit Action */}
                      <div className="mt-auto">
                        <button 
                          type="submit" disabled={isScheduling}
                          className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-black text-sm shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all flex items-center justify-center gap-2 disabled:bg-slate-400 disabled:shadow-none"
                        >
                          {isScheduling ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <><CheckCircle2 size={18}/> Confirm & Dispatch Instructions</>}
                        </button>
                      </div>
                    </form>

                  </div>
                </motion.div>
              ) : (
                <div className="flex h-[700px] flex-col items-center justify-center bg-slate-100/50 rounded-[2.5rem] border-2 border-dashed border-slate-200 text-center p-12">
                   <CalendarClock size={64} className="text-slate-200 mb-4" />
                   <h3 className="text-slate-400 font-bold uppercase tracking-widest">No Order Selected</h3>
                   <p className="text-slate-300 text-sm mt-2">Select a scan request from the queue to allocate a machine and time slot.</p>
                </div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ScanRequests;