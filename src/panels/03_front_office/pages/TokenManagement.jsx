import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Ticket, Users, Play, SkipForward, 
  RotateCcw, Search, Plus, Building2, 
  Clock, CheckCircle2, AlertCircle, X,
  Monitor, Volume2, UserPlus, ArrowRight
} from 'lucide-react';

// --- Mock Data ---
const DEPARTMENTS = [
  { id: 'gen', name: 'General Medicine', activeTokens: 12, serving: 'G-104', color: 'bg-blue-500' },
  { id: 'cardio', name: 'Cardiology', activeTokens: 5, serving: 'C-022', color: 'bg-rose-500' },
  { id: 'peds', name: 'Pediatrics', activeTokens: 8, serving: 'P-085', color: 'bg-indigo-500' },
  { id: 'ortho', name: 'Orthopedics', activeTokens: 3, serving: 'O-012', color: 'bg-emerald-500' },
];

const INITIAL_QUEUE = [
  { id: 1, token: 'G-105', patient: 'Amit Patel', dept: 'General Medicine', waitTime: '08m', status: 'Waiting' },
  { id: 2, token: 'G-106', patient: 'Smriti Irani', dept: 'General Medicine', waitTime: '15m', status: 'Waiting' },
  { id: 3, token: 'G-107', patient: 'Rajesh Kumar', dept: 'General Medicine', waitTime: '22m', status: 'Waiting' },
  { id: 4, token: 'G-108', patient: 'Neha Sharma', dept: 'General Medicine', waitTime: '30m', status: 'Waiting' },
];

// --- Sub-Components ---

const StatCard = ({ title, value, subtitle, icon: Icon, color }) => (
  <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-start gap-4">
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

// --- Main Page Component ---

const TokenManagement = () => {
  const [activeDept, setActiveDept] = useState(DEPARTMENTS[0]);
  const [queue, setQueue] = useState(INITIAL_QUEUE);
  const [isGenerating, setIsGenerating] = useState(false);
  const [nowServing, setNowServing] = useState('G-104');

  // Logic: Call Next Token
  const callNext = () => {
    if (queue.length === 0) return;
    const next = queue[0];
    setNowServing(next.token);
    setQueue(queue.slice(1));
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Token Management</h1>
          <p className="text-slate-500 text-sm mt-1">Monitor live queues and manage patient flow across departments.</p>
        </div>
        <button 
          onClick={() => setIsGenerating(true)}
          className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-bold hover:bg-indigo-700 transition-colors shadow-md shadow-indigo-200 flex items-center gap-2"
        >
          <Ticket size={18} /> Generate Token
        </button>
      </div>

      {/* KPI STATS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Total Tokens" value="142" subtitle="Issued today" icon={Ticket} color="bg-blue-500" />
        <StatCard title="Currently Serving" value="4" subtitle="Across all desks" icon={Play} color="bg-emerald-500" />
        <StatCard title="Avg. Wait Time" icon={Clock} value="18m" subtitle="Current estimate" color="bg-amber-500" />
        <StatCard title="Missed/Skipped" value="7" subtitle="Awaiting recall" icon={AlertCircle} color="bg-rose-500" />
      </div>

      <div className="flex flex-col xl:flex-row gap-8">
        
        {/* LEFT: Department Navigator */}
        <div className="w-full xl:w-72 shrink-0 space-y-3">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest px-2 mb-4">Departments</h3>
          {DEPARTMENTS.map((dept) => (
            <button
              key={dept.id}
              onClick={() => setActiveDept(dept)}
              className={`w-full text-left p-4 rounded-2xl transition-all flex items-center justify-between border ${
                activeDept.id === dept.id 
                ? 'bg-white border-indigo-200 shadow-md ring-1 ring-indigo-100' 
                : 'bg-slate-100/50 border-transparent hover:bg-slate-100 text-slate-500'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-2 h-2 rounded-full ${dept.color}`} />
                <span className={`text-sm font-bold ${activeDept.id === dept.id ? 'text-slate-900' : 'text-slate-500'}`}>
                  {dept.name}
                </span>
              </div>
              <span className="text-xs font-bold bg-white px-2 py-1 rounded-lg border border-slate-100 shadow-sm">
                {dept.activeTokens}
              </span>
            </button>
          ))}
        </div>

        {/* CENTER: Active Queue List */}
        <div className="flex-1 bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden flex flex-col min-h-[500px]">
          <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-lg ${activeDept.color} bg-opacity-10`}>
                <Users size={18} className={activeDept.color.replace('bg-', 'text-')} />
              </div>
              <h2 className="text-xl font-bold text-slate-900">{activeDept.name} Queue</h2>
            </div>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
              <input type="text" placeholder="Search token..." className="pl-9 pr-4 py-1.5 bg-white border border-slate-200 rounded-lg text-xs outline-none focus:ring-2 focus:ring-indigo-500/20 shadow-sm" />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-slate-100">
            <AnimatePresence>
              {queue.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-100 flex flex-col items-center justify-center text-slate-700 shrink-0">
                      <span className="text-[10px] font-black uppercase leading-none mb-1 opacity-40">TKN</span>
                      <span className="text-lg font-black leading-none">{item.token}</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">{item.patient}</h4>
                      <p className="text-xs text-slate-500 font-medium">Wait: {item.waitTime} • Priority: Normal</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="px-3 py-1.5 bg-indigo-50 text-indigo-700 rounded-lg text-xs font-bold hover:bg-indigo-100">Recall</button>
                    <button className="p-1.5 text-slate-400 hover:text-rose-500"><X size={18}/></button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* RIGHT: Now Serving Display */}
        <div className="w-full xl:w-96 flex flex-col gap-6">
          
          {/* Virtual Signage */}
          <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white shadow-2xl relative overflow-hidden ring-8 ring-slate-800">
            <div className="relative z-10 flex flex-col items-center text-center">
              <div className="flex justify-between w-full items-center mb-10">
                <span className="bg-indigo-500/20 text-indigo-400 px-3 py-1 rounded-full text-[10px] font-bold tracking-widest flex items-center gap-2 border border-indigo-500/30">
                  <Monitor size={12}/> SCREEN 01
                </span>
                <Volume2 size={18} className="text-slate-500" />
              </div>
              
              <p className="text-slate-500 text-xs font-bold uppercase tracking-[0.2em] mb-4">Now Serving</p>
              <motion.h2 
                key={nowServing}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-8xl font-black text-indigo-400 drop-shadow-[0_0_20px_rgba(129,140,248,0.3)] mb-6"
              >
                {nowServing}
              </motion.h2>
              <div className="h-px w-20 bg-slate-800 mb-6" />
              <p className="text-lg font-bold">{activeDept.name}</p>
              <p className="text-slate-500 text-sm mt-1">Please proceed to Room {activeDept.id === 'gen' ? '102' : '204'}</p>
            </div>
            
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
               <Ticket size={300} className="absolute -bottom-20 -right-20 rotate-12" />
            </div>
          </div>

          {/* Controls */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-800 mb-4 uppercase tracking-widest">Queue Controls</h3>
            <button 
              onClick={callNext}
              className="w-full py-4 bg-emerald-500 text-white rounded-2xl font-bold shadow-lg shadow-emerald-200 hover:bg-emerald-600 transition-all flex items-center justify-center gap-3"
            >
              <Play size={20} fill="currentColor" /> Call Next Patient
            </button>
            <div className="grid grid-cols-2 gap-3">
              <button className="py-3 bg-slate-100 text-slate-600 rounded-2xl text-xs font-bold hover:bg-slate-200 transition-all flex items-center justify-center gap-2">
                <SkipForward size={16} /> Skip
              </button>
              <button className="py-3 bg-slate-100 text-slate-600 rounded-2xl text-xs font-bold hover:bg-slate-200 transition-all flex items-center justify-center gap-2">
                <RotateCcw size={16} /> Recall
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* GENERATE TOKEN MODAL */}
      <AnimatePresence>
        {isGenerating && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setIsGenerating(false)}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100]"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-white rounded-[2rem] shadow-2xl z-[101] overflow-hidden"
            >
              <div className="p-8">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-black text-slate-900">Issue Token</h2>
                  <button onClick={() => setIsGenerating(false)} className="p-2 hover:bg-slate-100 rounded-full text-slate-400">
                    <X size={20} />
                  </button>
                </div>

                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Patient Name / UHID</label>
                    <div className="relative">
                      <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input type="text" placeholder="Search or Type walk-in name..." className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none text-sm" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Department</label>
                    <div className="grid grid-cols-2 gap-2">
                      {DEPARTMENTS.map(d => (
                        <button key={d.id} className="py-2.5 px-3 border border-slate-200 rounded-xl text-xs font-bold text-slate-600 hover:border-indigo-500 hover:text-indigo-600 transition-all text-left">
                          {d.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="p-4 bg-indigo-50 border border-indigo-100 rounded-2xl flex items-center gap-4">
                     <div className="p-2 bg-white rounded-lg shadow-sm text-indigo-600"><UserPlus size={20}/></div>
                     <div>
                       <p className="text-xs font-bold text-indigo-900">New Patient Registration?</p>
                       <p className="text-[10px] text-indigo-600">Click to create a record first.</p>
                     </div>
                     <ArrowRight size={16} className="ml-auto text-indigo-400" />
                  </div>

                  <button 
                    onClick={() => setIsGenerating(false)}
                    className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all flex items-center justify-center gap-2"
                  >
                    Print & Issue Token
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
};

export default TokenManagement;