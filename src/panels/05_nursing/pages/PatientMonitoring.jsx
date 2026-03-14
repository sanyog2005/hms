import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  HeartPulse, Thermometer, Droplets, Activity, 
  Search, Plus, Save, Clock, History, 
  AlertCircle, CheckCircle2, ArrowLeft, 
  LineChart, ChevronRight, User, Bed,
  Trash2
} from 'lucide-react';

// --- Mock Data ---
const PATIENT_INFO = {
  name: "James Wilson",
  id: "PT-901",
  bed: "Ward 4B - B-01",
  age: "54y",
  gender: "Male"
};

const VITALS_HISTORY = [
  { id: 1, time: '10:30 AM', date: 'Mar 13, 2026', bp: '120/80', hr: '72', temp: '98.6', spo2: '98', status: 'Normal' },
  { id: 2, time: '08:15 AM', date: 'Mar 13, 2026', bp: '135/85', hr: '88', temp: '99.1', spo2: '96', status: 'Elevated' },
  { id: 3, time: '11:00 PM', date: 'Mar 12, 2026', bp: '118/76', hr: '68', temp: '98.4', spo2: '99', status: 'Normal' },
];

// --- Sub-Components ---

const VitalEntryInput = ({ label, icon: Icon, unit, placeholder, colorClass, value, onChange }) => (
  <div className="space-y-1.5">
    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
      <Icon size={14} className={colorClass.replace('bg-', 'text-')} />
      {label}
    </label>
    <div className="relative">
      <input 
        type="text" 
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full pl-4 pr-12 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all font-bold text-slate-800"
      />
      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400 uppercase">
        {unit}
      </span>
    </div>
  </div>
);

const CurrentVitalCard = ({ label, value, unit, icon: Icon, color, trend }) => (
  <div className="bg-white p-5 rounded-[2rem] border border-slate-100 shadow-sm flex flex-col justify-between h-full group hover:shadow-md transition-all">
    <div className="flex justify-between items-start mb-4">
      <div className={`p-3 rounded-2xl ${color} bg-opacity-10 shrink-0`}>
        <Icon size={24} className={color.replace('bg-', 'text-')} />
      </div>
      <span className={`text-[10px] font-black px-2 py-1 rounded-full ${
        trend === 'stable' ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'
      }`}>
        {trend.toUpperCase()}
      </span>
    </div>
    <div>
      <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">{label}</p>
      <div className="flex items-baseline gap-1 mt-1">
        <h3 className="text-3xl font-black text-slate-900">{value}</h3>
        <span className="text-xs font-bold text-slate-400 uppercase">{unit}</span>
      </div>
    </div>
  </div>
);

// --- Main Page Component ---

const PatientMonitoring = () => {
  const [formData, setFormData] = useState({ bp: '', hr: '', temp: '', spo2: '' });
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => setIsSaving(false), 1000);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800">
      
      {/* HEADER */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8 gap-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-5">
          <div className="w-16 h-16 rounded-3xl bg-white border border-slate-200 shadow-sm flex items-center justify-center text-indigo-600">
            <User size={32} />
          </div>
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">{PATIENT_INFO.name}</h1>
            <div className="flex items-center gap-3 text-sm font-medium text-slate-500 mt-1">
              <span className="bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded text-xs font-bold">{PATIENT_INFO.id}</span>
              <span>{PATIENT_INFO.age}, {PATIENT_INFO.gender}</span>
              <span className="flex items-center gap-1"><Bed size={14}/> {PATIENT_INFO.bed}</span>
            </div>
          </div>
        </div>
        
        <button className="p-2 bg-white border border-slate-200 rounded-2xl hover:bg-slate-50 transition-colors text-slate-600 flex items-center gap-2 text-sm font-bold shadow-sm">
          <ArrowLeft size={18}/> Back to Ward
        </button>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 xl:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: Entry Form (4 cols) */}
        <div className="xl:col-span-4 space-y-6">
          <motion.div 
            initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden"
          >
            <div className="p-6 border-b border-slate-100 bg-slate-50/50">
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Plus size={20} className="text-indigo-600" /> New Vitals Log
              </h2>
            </div>
            
            <div className="p-6 space-y-5">
              <VitalEntryInput 
                label="Blood Pressure" icon={Activity} unit="mmHg" placeholder="120/80" colorClass="bg-blue-500"
                value={formData.bp} onChange={(v) => setFormData({...formData, bp: v})}
              />
              <VitalEntryInput 
                label="Heart Rate" icon={HeartPulse} unit="BPM" placeholder="72" colorClass="bg-rose-500"
                value={formData.hr} onChange={(v) => setFormData({...formData, hr: v})}
              />
              <VitalEntryInput 
                label="Temperature" icon={Thermometer} unit="°F" placeholder="98.6" colorClass="bg-orange-500"
                value={formData.temp} onChange={(v) => setFormData({...formData, temp: v})}
              />
              <VitalEntryInput 
                label="Oxygen Levels" icon={Droplets} unit="SpO2%" placeholder="98" colorClass="bg-indigo-500"
                value={formData.spo2} onChange={(v) => setFormData({...formData, spo2: v})}
              />

              <div className="pt-4">
                <button 
                  onClick={handleSave}
                  disabled={isSaving}
                  className="w-full py-4 bg-indigo-600 text-white rounded-[1.5rem] font-black shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all flex items-center justify-center gap-2 disabled:bg-slate-400"
                >
                  {isSaving ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <><Save size={20}/> Save Entry</>
                  )}
                </button>
              </div>
            </div>
          </motion.div>

          <div className="bg-amber-50 border border-amber-100 p-5 rounded-[2rem] flex gap-4">
             <AlertCircle size={24} className="text-amber-500 shrink-0" />
             <div>
               <p className="text-sm font-bold text-amber-900">Alert Thresholds</p>
               <p className="text-xs text-amber-700 mt-1">SPO2 below 94% or Temp above 101°F will trigger an automatic nursing station alert.</p>
             </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Current Dashboard & Trends (8 cols) */}
        <div className="xl:col-span-8 space-y-8">
          
          {/* Top Status Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
             <CurrentVitalCard label="BP Rate" value="120/80" unit="mmHg" icon={Activity} color="bg-blue-500" trend="stable" />
             <CurrentVitalCard label="Heart Rate" value="72" unit="bpm" icon={HeartPulse} color="bg-rose-500" trend="stable" />
             <CurrentVitalCard label="Temp" value="98.6" unit="°F" icon={Thermometer} color="bg-orange-500" trend="stable" />
             <CurrentVitalCard label="SPO2" value="98" unit="%" icon={Droplets} color="bg-indigo-500" trend="stable" />
          </div>

          {/* History List */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden"
          >
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <History size={20} className="text-indigo-600" /> Observation Logs
              </h2>
              <button className="text-xs font-bold text-indigo-600 hover:bg-indigo-50 px-3 py-1.5 rounded-lg transition-all flex items-center gap-1">
                View Trends <LineChart size={14}/>
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-50">
                    <th className="px-6 py-4">Time & Date</th>
                    <th className="px-6 py-4">BP</th>
                    <th className="px-6 py-4">Pulse</th>
                    <th className="px-6 py-4">Temp</th>
                    <th className="px-6 py-4">SPO2</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {VITALS_HISTORY.map((log) => (
                    <tr key={log.id} className="hover:bg-slate-50 transition-colors group">
                      <td className="px-6 py-4">
                        <p className="font-bold text-slate-800">{log.time}</p>
                        <p className="text-[10px] text-slate-400 font-bold uppercase">{log.date}</p>
                      </td>
                      <td className="px-6 py-4 font-mono font-bold text-slate-700">{log.bp}</td>
                      <td className="px-6 py-4 font-bold text-slate-700">{log.hr} <span className="text-[10px] text-slate-400">BPM</span></td>
                      <td className="px-6 py-4 font-bold text-slate-700">{log.temp}°F</td>
                      <td className="px-6 py-4 font-bold text-indigo-600">{log.spo2}%</td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 rounded-md text-[10px] font-black uppercase border ${
                          log.status === 'Normal' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' : 'bg-amber-50 text-amber-700 border-amber-100'
                        }`}>
                          {log.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                         <button className="p-2 text-slate-300 hover:text-rose-500 opacity-0 group-hover:opacity-100 transition-all">
                           <Trash2 size={16}/>
                         </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            <div className="p-4 bg-slate-50 border-t border-slate-100 text-center">
               <button className="text-xs font-bold text-slate-500 hover:text-indigo-600 transition-colors">Load More History</button>
            </div>
          </motion.div>
        </div>

      </div>
    </div>
  );
};

export default PatientMonitoring;