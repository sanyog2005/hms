import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, Activity, Bell, CheckSquare, 
  Search, Thermometer, HeartPulse, Droplets, 
  Clock, AlertCircle, ChevronRight, MoreVertical,
  Plus, Pill, Syringe, ClipboardCheck, 
  Bed, ArrowUpRight, MessageSquare
} from 'lucide-react';

// --- Mock Data ---
const NURSE_INFO = {
  name: "Staff Nurse Emily",
  station: "Ward 4B - Oncology",
  shift: "Morning Shift (07:00 - 15:00)"
};

const STATS = [
  { title: "Assigned Patients", value: "6", subtitle: "Full Capacity", icon: Users, color: "bg-blue-500" },
  { title: "Active Alerts", value: "2", subtitle: "1 Critical", icon: Bell, color: "bg-rose-500" },
  { title: "Pending Meds", value: "14", subtitle: "Next 2 hours", icon: Pill, color: "bg-amber-500" },
  { title: "Tasks Finished", value: "85%", subtitle: "Today's Progress", icon: CheckSquare, color: "bg-emerald-500" },
];

const PATIENTS = [
  { id: 'PT-901', name: 'James Wilson', bed: 'B-01', status: 'Stable', vitals: { hr: '72', bp: '120/80', spo2: '98%' }, risk: 'Low' },
  { id: 'PT-905', name: 'Maria Garcia', bed: 'B-04', status: 'Requires Review', vitals: { hr: '105', bp: '145/95', spo2: '94%' }, risk: 'High' },
  { id: 'PT-912', name: 'Robert Chen', bed: 'B-09', status: 'Sleeping', vitals: { hr: '65', bp: '115/75', spo2: '99%' }, risk: 'Low' },
  { id: 'PT-915', name: 'Sarah Miller', bed: 'B-12', status: 'Post-Op', vitals: { hr: '88', bp: '130/85', spo2: '97%' }, risk: 'Medium' },
];

const ALERTS = [
  { id: 'a1', type: 'Critical', message: 'Bed B-04: Abnormal Heart Rate', time: '2 mins ago', severity: 'high' },
  { id: 'a2', type: 'Nurse Call', message: 'Bed B-01: Patient requesting water', time: '10 mins ago', severity: 'low' },
];

const TASKS = [
  { id: 't1', title: 'Administer Insulin', patient: 'Maria Garcia (B-04)', time: '12:00 PM', category: 'Medication', completed: false },
  { id: 't2', title: 'Wound Dressing Change', patient: 'Sarah Miller (B-12)', time: '12:30 PM', category: 'Clinical', completed: false },
  { id: 't3', title: 'Vitals Checkup', patient: 'James Wilson (B-01)', time: '01:00 PM', category: 'Observation', completed: true },
];

// --- Sub-Components ---

const StatCard = ({ title, value, subtitle, icon: Icon, color, index }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }}
    className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm flex items-start gap-4"
  >
    <div className={`p-3 rounded-2xl ${color} bg-opacity-10 shrink-0`}>
      <Icon size={24} className={color.replace('bg-', 'text-')} />
    </div>
    <div>
      <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">{title}</p>
      <h3 className="text-2xl font-black text-slate-900">{value}</h3>
      <p className="text-[10px] text-slate-400 font-bold uppercase mt-1">{subtitle}</p>
    </div>
  </motion.div>
);

// --- Main Page Component ---

const NurseDashboard = () => {
  const [filter, setFilter] = useState('All');

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800">
      
      {/* HEADER */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8 gap-6 max-w-[1600px] mx-auto">
        <div>
          <div className="flex items-center gap-3 mb-1">
             <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
             <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Active Shift: {NURSE_INFO.station}</span>
          </div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Welcome, {NURSE_INFO.name}</h1>
          <p className="text-slate-500 text-sm font-medium">{NURSE_INFO.shift}</p>
        </div>
        
        <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
          <div className="relative flex-1 lg:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search patients or beds..." 
              className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500/20 outline-none text-sm shadow-sm"
            />
          </div>
          <button className="px-6 py-3 bg-indigo-600 text-white rounded-2xl text-sm font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 flex items-center gap-2">
            <Plus size={18} /> Handover Report
          </button>
        </div>
      </div>

      <div className="max-w-[1600px] mx-auto">
        {/* KPI STATS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {STATS.map((stat, idx) => (
            <StatCard key={idx} {...stat} index={idx} />
          ))}
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
          
          {/* LEFT: Assigned Patients (8 cols) */}
          <div className="xl:col-span-8 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <Bed size={20} className="text-blue-500" /> Patient Roster
              </h2>
              <div className="flex bg-slate-200/50 p-1 rounded-xl">
                {['All', 'Critical', 'Medication Due'].map(t => (
                  <button 
                    key={t} onClick={() => setFilter(t)}
                    className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${filter === t ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500'}`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {PATIENTS.map((patient) => (
                <motion.div 
                  key={patient.id}
                  whileHover={{ y: -4 }}
                  className="bg-white rounded-[2rem] border border-slate-200 shadow-sm overflow-hidden group"
                >
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-6">
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-2xl bg-slate-100 flex items-center justify-center font-bold text-lg text-slate-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                          {patient.bed}
                        </div>
                        <div>
                          <h3 className="font-bold text-slate-900">{patient.name}</h3>
                          <p className="text-xs text-slate-400 font-medium">{patient.id} • {patient.status}</p>
                        </div>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter border ${
                        patient.risk === 'High' ? 'bg-rose-50 text-rose-600 border-rose-100 animate-pulse' : 'bg-emerald-50 text-emerald-600 border-emerald-100'
                      }`}>
                        {patient.risk} Risk
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-4 mb-6">
                      <div className="text-center p-3 bg-slate-50 rounded-2xl border border-slate-100">
                        <HeartPulse size={16} className="text-rose-500 mx-auto mb-1" />
                        <p className="text-xs font-black text-slate-800">{patient.vitals.hr}</p>
                        <p className="text-[9px] text-slate-400 uppercase font-bold">BPM</p>
                      </div>
                      <div className="text-center p-3 bg-slate-50 rounded-2xl border border-slate-100">
                        <Activity size={16} className="text-blue-500 mx-auto mb-1" />
                        <p className="text-xs font-black text-slate-800">{patient.vitals.bp}</p>
                        <p className="text-[9px] text-slate-400 uppercase font-bold">mmHg</p>
                      </div>
                      <div className="text-center p-3 bg-slate-50 rounded-2xl border border-slate-100">
                        <Droplets size={16} className="text-indigo-500 mx-auto mb-1" />
                        <p className="text-xs font-black text-slate-800">{patient.vitals.spo2}</p>
                        <p className="text-[9px] text-slate-400 uppercase font-bold">SpO2</p>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <button className="flex-1 py-2.5 bg-indigo-50 text-indigo-700 rounded-xl text-xs font-bold hover:bg-indigo-100 transition-colors">
                        Add Note
                      </button>
                      <button className="flex-1 py-2.5 bg-indigo-600 text-white rounded-xl text-xs font-bold hover:bg-indigo-700 transition-colors flex items-center justify-center gap-1">
                        Full Charts <ChevronRight size={14} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* RIGHT: Alerts & Tasks (4 cols) */}
          <div className="xl:col-span-4 space-y-8">
            
            {/* Alerts Sidebar */}
            <div className="bg-white rounded-[2rem] border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Bell size={18} className="text-rose-500" /> Active Alerts
                </h2>
                <span className="bg-rose-100 text-rose-600 px-2 py-0.5 rounded-lg text-[10px] font-black">2 LIVE</span>
              </div>
              <div className="p-4 space-y-3">
                {ALERTS.map(alert => (
                  <div key={alert.id} className={`p-4 rounded-2xl border flex gap-4 ${
                    alert.severity === 'high' ? 'bg-rose-50 border-rose-100' : 'bg-slate-50 border-slate-100'
                  }`}>
                    <div className={`p-2 rounded-xl h-fit ${
                       alert.severity === 'high' ? 'bg-rose-600 text-white' : 'bg-slate-200 text-slate-500'
                    }`}>
                      <AlertCircle size={18} />
                    </div>
                    <div>
                      <h4 className={`text-sm font-bold ${alert.severity === 'high' ? 'text-rose-900' : 'text-slate-800'}`}>{alert.type}</h4>
                      <p className={`text-xs mt-1 ${alert.severity === 'high' ? 'text-rose-700' : 'text-slate-500'}`}>{alert.message}</p>
                      <p className="text-[10px] text-slate-400 font-bold mt-2 uppercase tracking-tighter">{alert.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Tasks Sidebar */}
            <div className="bg-white rounded-[2rem] border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <CheckSquare size={18} className="text-emerald-500" /> Care Tasks
                </h2>
                <button className="text-indigo-600 hover:text-indigo-800 transition-colors">
                   <Plus size={20} />
                </button>
              </div>
              <div className="divide-y divide-slate-100">
                {TASKS.map(task => (
                  <div key={task.id} className="p-5 flex items-start gap-4 group hover:bg-slate-50 transition-colors">
                    <button className={`mt-1 w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all ${
                      task.completed ? 'bg-emerald-500 border-emerald-500' : 'border-slate-300'
                    }`}>
                      {task.completed && <ClipboardCheck size={12} className="text-white" />}
                    </button>
                    <div className="flex-1 min-w-0">
                      <h4 className={`text-sm font-bold ${task.completed ? 'text-slate-400 line-through' : 'text-slate-900'}`}>
                        {task.title}
                      </h4>
                      <p className="text-xs text-slate-500 mt-0.5">{task.patient}</p>
                      <div className="flex items-center gap-3 mt-3">
                        <span className="text-[10px] font-bold text-slate-400 uppercase flex items-center gap-1">
                          <Clock size={10} /> {task.time}
                        </span>
                        <span className="text-[10px] font-bold bg-slate-100 text-slate-500 px-2 py-0.5 rounded-md">
                          {task.category}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-4 bg-slate-50 border-t border-slate-100">
                <button className="w-full py-2.5 bg-white border border-slate-200 text-slate-600 rounded-xl text-xs font-bold hover:bg-slate-100 transition-all flex items-center justify-center gap-2">
                  View Tomorrow's Schedule <ArrowUpRight size={14} />
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default NurseDashboard;