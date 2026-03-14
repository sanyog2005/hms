import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Activity, Clock, AlertCircle, CheckCircle2, 
  Search, Filter, Camera, FileImage, 
  ArrowRight, UploadCloud, Stethoscope, 
  User, FileText, ChevronRight, X
} from 'lucide-react';

// --- Mock Data ---
const SCAN_REQUESTS = [
  { 
    id: 'RAD-2026-101', patient: 'Rajesh Kumar', uhid: 'UHID-8842', 
    scanType: 'MRI Brain w/ Contrast', modality: 'MRI', priority: 'STAT', 
    doctor: 'Dr. Rahul Verma', time: '10:15 AM', status: 'Pending',
    clinicalNotes: 'Sudden onset severe headache, rule out hemorrhagic stroke.'
  },
  { 
    id: 'RAD-2026-102', patient: 'Smriti Irani', uhid: 'UHID-1120', 
    scanType: 'Chest X-Ray PA View', modality: 'X-Ray', priority: 'Routine', 
    doctor: 'Dr. Sarah Jenkins', time: '10:45 AM', status: 'In Progress',
    clinicalNotes: 'Persistent cough for 3 weeks, low-grade fever.'
  },
  { 
    id: 'RAD-2026-103', patient: 'Amit Patel', uhid: 'UHID-5540', 
    scanType: 'USG Abdomen & Pelvis', modality: 'Ultrasound', priority: 'Routine', 
    doctor: 'Dr. Priya Singh', time: '11:30 AM', status: 'Pending',
    clinicalNotes: 'Right lower quadrant pain, suspect appendicitis.'
  },
  { 
    id: 'RAD-2026-104', patient: 'Sarah Miller', uhid: 'UHID-1056', 
    scanType: 'CT Thorax High Resolution', modality: 'CT Scan', priority: 'STAT', 
    doctor: 'Dr. Sarah Jenkins', time: '12:00 PM', status: 'Pending',
    clinicalNotes: 'Post-op breathing difficulty, check for pulmonary embolism.'
  },
  { 
    id: 'RAD-2026-105', patient: 'Vikram Malhotra', uhid: 'UHID-3391', 
    scanType: 'Knee X-Ray AP/LAT', modality: 'X-Ray', priority: 'Routine', 
    doctor: 'Dr. Vikram Das', time: '12:45 PM', status: 'Pending',
    clinicalNotes: 'Sports injury, suspected ligament tear or minor fracture.'
  }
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

const RadiologistDashboard = () => {
  const [filter, setFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeScanId, setActiveScanId] = useState(SCAN_REQUESTS[0].id);

  const activeScan = useMemo(() => SCAN_REQUESTS.find(s => s.id === activeScanId), [activeScanId]);

  const filteredRequests = useMemo(() => {
    return SCAN_REQUESTS.filter(s => {
      const matchesSearch = s.patient.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            s.scanType.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesFilter = filter === 'All' || s.status === filter || s.modality === filter;
      return matchesSearch && matchesFilter;
    });
  }, [searchQuery, filter]);

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800">
      
      {/* HEADER */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8 gap-4 max-w-[1500px] mx-auto">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Radiology Department</h1>
          <p className="text-slate-500 text-sm font-medium mt-1">Manage imaging requests, process scans, and generate diagnostic reports.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-5 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl text-sm font-bold shadow-sm hover:bg-slate-50 transition-all flex items-center gap-2">
            <FileText size={18} /> Drafted Reports
          </button>
        </div>
      </div>

      <div className="max-w-[1500px] mx-auto">
        
        {/* KPI STATS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard title="Pending Requests" value="14" subtitle="Waiting for scans" icon={Clock} color="bg-amber-500" />
          <StatCard title="STAT / Urgent" value="03" subtitle="Immediate action required" icon={AlertCircle} color="bg-rose-500" />
          <StatCard title="Scans Completed" value="42" subtitle="Today's Volume" icon={Camera} color="bg-indigo-500" />
          <StatCard title="Reports Pending" value="08" subtitle="Awaiting dictation" icon={FileText} color="bg-blue-500" />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
          
          {/* LEFT COLUMN: Scan Queue (5 cols) */}
          <div className="xl:col-span-5 space-y-6">
            
            {/* Filters & Search */}
            <div className="bg-white p-4 rounded-[2rem] border border-slate-200 shadow-sm space-y-4">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" placeholder="Search Patient, UHID, or Scan Type..." 
                  value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none text-sm transition-all font-medium"
                />
              </div>
              <div className="flex gap-2 overflow-x-auto pb-1 custom-scrollbar">
                {['All', 'STAT', 'X-Ray', 'MRI', 'CT Scan', 'Ultrasound'].map(t => (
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
                <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Incoming Requests</span>
                <span className="bg-indigo-100 text-indigo-700 py-0.5 px-2 rounded-full text-[10px] font-bold">{filteredRequests.length} Active</span>
              </div>
              
              <div className="flex-1 overflow-y-auto custom-scrollbar p-3 space-y-2">
                <AnimatePresence>
                  {filteredRequests.map(req => {
                    const isActive = activeScanId === req.id;
                    return (
                      <motion.button
                        key={req.id}
                        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }}
                        onClick={() => setActiveScanId(req.id)}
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
                            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">{req.id} • {req.modality}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className={`inline-block mb-2 px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-wider border ${
                            req.status === 'In Progress' ? 'bg-blue-50 text-blue-600 border-blue-200' : 'bg-amber-50 text-amber-600 border-amber-200'
                          }`}>
                            {req.status}
                          </span>
                          <p className={`text-[10px] font-bold ${isActive ? 'text-indigo-400' : 'text-slate-400'}`}>{req.time}</p>
                        </div>
                      </motion.button>
                    );
                  })}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Scan Workspace (7 cols) */}
          <div className="xl:col-span-7">
            <AnimatePresence mode="wait">
              {activeScan ? (
                <motion.div
                  key={activeScan.id}
                  initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                  className="bg-white rounded-[2.5rem] border border-slate-200 shadow-xl overflow-hidden flex flex-col sticky top-8"
                >
                  {/* Header Context */}
                  <div className="p-8 bg-slate-900 text-white relative overflow-hidden">
                    <div className="relative z-10">
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex items-center gap-3">
                          <span className={`px-3 py-1 border rounded-lg text-[10px] font-black uppercase tracking-widest ${
                            activeScan.priority === 'STAT' ? 'bg-rose-500/20 text-rose-300 border-rose-500/30' : 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30'
                          }`}>
                            {activeScan.modality} REQUEST
                          </span>
                          <span className="text-sm font-mono text-slate-400">{activeScan.id}</span>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                          activeScan.status === 'In Progress' ? 'bg-blue-500 text-white' : 'bg-amber-500 text-slate-900'
                        }`}>
                          {activeScan.status}
                        </span>
                      </div>
                      
                      <h2 className="text-3xl font-black mb-2 text-indigo-100">{activeScan.scanType}</h2>
                      
                      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-4 text-sm font-medium text-slate-300">
                         <span className="flex items-center gap-1.5"><User size={16} className="text-slate-500"/> {activeScan.patient} ({activeScan.uhid})</span>
                         <span className="flex items-center gap-1.5"><Stethoscope size={16} className="text-slate-500"/> {activeScan.doctor}</span>
                      </div>
                    </div>
                    {/* Background Graphic */}
                    <FileImage size={160} className="absolute -bottom-10 -right-10 text-white/5 rotate-12" />
                  </div>

                  <div className="p-8 bg-slate-50/50 flex-1 flex flex-col">
                    
                    {/* Clinical Indication */}
                    <div className="bg-amber-50 border border-amber-200 p-5 rounded-2xl flex items-start gap-4 mb-8">
                       <div className="p-2 bg-amber-100 text-amber-600 rounded-xl shrink-0 mt-0.5">
                         <AlertCircle size={20} />
                       </div>
                       <div>
                         <p className="text-xs font-black text-amber-800 uppercase tracking-widest mb-1">Clinical Notes / Indication</p>
                         <p className="text-sm text-amber-900 leading-relaxed font-medium">"{activeScan.clinicalNotes}"</p>
                       </div>
                    </div>

                    {/* Action Area: Image Upload */}
                    <div className="flex-1 flex flex-col mb-8">
                      <div className="flex justify-between items-end mb-4">
                         <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest">Image Acquisition</h3>
                         {activeScan.status === 'Pending' && (
                           <button className="text-xs font-bold bg-indigo-50 text-indigo-700 px-3 py-1.5 rounded-lg hover:bg-indigo-100 transition-colors">
                             Start Scan / Mark In-Progress
                           </button>
                         )}
                      </div>
                      
                      <div className="flex-1 border-2 border-dashed border-slate-300 rounded-3xl bg-white flex flex-col items-center justify-center p-12 text-center group hover:border-indigo-400 hover:bg-indigo-50/30 transition-all cursor-pointer">
                         <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-indigo-100 transition-all">
                           <UploadCloud size={32} className="text-slate-400 group-hover:text-indigo-600 transition-colors" />
                         </div>
                         <h4 className="text-lg font-bold text-slate-800 mb-2">Upload DICOM / Scan Images</h4>
                         <p className="text-sm text-slate-500 max-w-sm mx-auto">
                           Drag and drop imaging files here from the modality workstation, or click to browse.
                         </p>
                      </div>
                    </div>

                    {/* Workflow Actions */}
                    <div className="grid grid-cols-2 gap-4">
                      <button className="py-4 bg-white border border-slate-200 text-slate-700 rounded-2xl font-black text-sm shadow-sm hover:bg-slate-50 transition-all flex items-center justify-center gap-2">
                        Reject / Query Request
                      </button>
                      <button className="py-4 bg-indigo-600 text-white rounded-2xl font-black text-sm shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all flex items-center justify-center gap-2">
                        Proceed to Reporting <ArrowRight size={18}/>
                      </button>
                    </div>

                  </div>
                </motion.div>
              ) : (
                <div className="flex h-[700px] flex-col items-center justify-center bg-slate-100/50 rounded-[2.5rem] border-2 border-dashed border-slate-200 text-center p-12">
                   <Activity size={64} className="text-slate-200 mb-4" />
                   <h3 className="text-slate-400 font-bold uppercase tracking-widest">No Scan Selected</h3>
                   <p className="text-slate-300 text-sm mt-2">Select a radiology request from the queue to view details or upload images.</p>
                </div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </div>
  );
};

export default RadiologistDashboard;