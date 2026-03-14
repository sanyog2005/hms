import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Pill, Clock, CheckCircle2, AlertCircle, 
  Search, Plus, ShieldAlert, History, 
  ChevronRight, ArrowLeft, Info, Syringe,
  Timer, XCircle, MoreVertical, User
} from 'lucide-react';

// --- Mock Data ---
const PATIENT_INFO = {
  name: "James Wilson",
  id: "PT-901",
  bed: "Ward 4B - B-01",
  allergies: ["Penicillin", "NSAIDs"]
};

const INITIAL_SCHEDULE = [
  { id: 'm1', name: 'Atorvastatin', dosage: '40mg', route: 'Oral', time: '08:00 AM', status: 'Given', adminBy: 'Nurse Emily' },
  { id: 'm2', name: 'Metoprolol', dosage: '25mg', route: 'Oral', time: '09:30 AM', status: 'Missed', reason: 'Patient at Radiology' },
  { id: 'm3', name: 'Insulin Glargine', dosage: '12 Units', route: 'Subcutaneous', time: '11:00 AM', status: 'Pending' },
  { id: 'm4', name: 'Aspirin', dosage: '75mg', route: 'Oral', time: '01:00 PM', status: 'Pending' },
  { id: 'm5', name: 'Ceftriaxone', dosage: '1g', route: 'IV Infusion', time: '08:00 PM', status: 'Pending' },
];

// --- Sub-Components ---

const StatCard = ({ title, value, subtitle, icon: Icon, color }) => (
  <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm flex items-start gap-4">
    <div className={`p-3 rounded-2xl ${color} bg-opacity-10 shrink-0`}>
      <Icon size={22} className={color.replace('bg-', 'text-')} />
    </div>
    <div>
      <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest mb-1">{title}</p>
      <h3 className="text-2xl font-black text-slate-900">{value}</h3>
      <p className="text-[10px] text-slate-400 font-bold uppercase mt-1">{subtitle}</p>
    </div>
  </div>
);

// --- Main Page Component ---

const MedicationAdministration = () => {
  const [schedule, setSchedule] = useState(INITIAL_SCHEDULE);
  const [activeTab, setActiveTab] = useState('Today');

  const handleAdminister = (id) => {
    setSchedule(schedule.map(m => 
      m.id === id ? { ...m, status: 'Given', adminBy: 'Staff Nurse' } : m
    ));
  };

  const missedMeds = schedule.filter(m => m.status === 'Missed');
  const pendingMeds = schedule.filter(m => m.status === 'Pending');

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800">
      
      {/* HEADER */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8 gap-6 max-w-6xl mx-auto">
        <div className="flex items-center gap-5">
          <div className="w-16 h-16 rounded-3xl bg-white border border-slate-200 shadow-sm flex items-center justify-center text-indigo-600">
            <User size={32} />
          </div>
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">{PATIENT_INFO.name}</h1>
            <div className="flex items-center gap-3 text-sm font-medium text-slate-500 mt-1">
              <span className="bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded text-xs font-bold">{PATIENT_INFO.id}</span>
              <span className="text-rose-600 font-bold flex items-center gap-1">
                <ShieldAlert size={14}/> Allergies: {PATIENT_INFO.allergies.join(', ')}
              </span>
            </div>
          </div>
        </div>
        
        <div className="flex gap-2">
          <button className="p-3 bg-white border border-slate-200 rounded-2xl text-slate-600 hover:bg-slate-50 shadow-sm transition-all">
            <History size={20} />
          </button>
          <button className="px-6 py-3 bg-indigo-600 text-white rounded-2xl text-sm font-bold hover:bg-indigo-700 shadow-lg shadow-indigo-200 flex items-center gap-2">
            <Plus size={18} /> New Prescription
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto">
        
        {/* KPI STATS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <StatCard title="Total Doses" value="5" subtitle="Scheduled for today" icon={Pill} color="bg-blue-500" />
          <StatCard title="Administered" value="1" subtitle="Success rate: 20%" icon={CheckCircle2} color="bg-emerald-500" />
          <StatCard title="Pending" value={pendingMeds.length} subtitle="Next: 11:00 AM" icon={Timer} color="bg-amber-500" />
          <StatCard title="Missed" value={missedMeds.length} subtitle="Requires follow-up" icon={AlertCircle} color="bg-rose-500" />
        </div>

        {/* ALERTS SECTION (Conditional) */}
        <AnimatePresence>
          {missedMeds.length > 0 && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
              className="mb-8 bg-rose-50 border border-rose-100 rounded-[2rem] p-6 overflow-hidden"
            >
              <div className="flex items-center gap-3 mb-4">
                 <AlertCircle className="text-rose-500" size={24} />
                 <h2 className="text-lg font-black text-rose-900 uppercase tracking-tight">Critical: Missed Medications</h2>
              </div>
              <div className="space-y-3">
                {missedMeds.map(med => (
                  <div key={med.id} className="bg-white/60 p-4 rounded-2xl flex flex-col sm:flex-row justify-between items-center gap-4">
                    <div className="flex items-center gap-4">
                       <div className="p-2 bg-rose-100 text-rose-600 rounded-xl"><XCircle size={20}/></div>
                       <div>
                         <p className="font-bold text-slate-900">{med.name} ({med.dosage})</p>
                         <p className="text-xs text-rose-700 font-medium">Scheduled for {med.time} • Reason: {med.reason}</p>
                       </div>
                    </div>
                    <button className="px-6 py-2 bg-rose-600 text-white rounded-xl text-xs font-bold hover:bg-rose-700 transition-all">
                      Acknowledge & Reschedule
                    </button>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* MAIN SCHEDULE LIST */}
        <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <Clock size={22} className="text-indigo-600" /> Administration Schedule
            </h2>
            <div className="flex bg-slate-200/50 p-1 rounded-xl">
               {['Today', 'Yesterday', 'Log'].map(tab => (
                 <button 
                  key={tab} onClick={() => setActiveTab(tab)}
                  className={`px-5 py-1.5 rounded-lg text-xs font-bold transition-all ${activeTab === tab ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500'}`}
                 >
                   {tab}
                 </button>
               ))}
            </div>
          </div>

          <div className="divide-y divide-slate-100">
            {schedule.map((med, idx) => (
              <motion.div 
                key={med.id}
                className={`p-6 flex flex-col sm:flex-row sm:items-center gap-6 group hover:bg-slate-50/50 transition-colors ${med.status === 'Given' ? 'bg-slate-50/30' : ''}`}
              >
                {/* Time Indicator */}
                <div className="w-24 shrink-0 text-center sm:text-left">
                  <p className={`text-lg font-black ${med.status === 'Given' ? 'text-slate-400' : 'text-slate-900'}`}>{med.time.split(' ')[0]}</p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase">{med.time.split(' ')[1]}</p>
                </div>

                {/* Vertical Divider Line */}
                <div className="hidden sm:block w-px h-12 bg-slate-100 group-hover:bg-indigo-100 transition-colors" />

                {/* Med Info */}
                <div className="flex-1 flex items-start gap-4">
                  <div className={`p-3 rounded-2xl shrink-0 ${
                    med.status === 'Given' ? 'bg-emerald-50 text-emerald-500' : 
                    med.status === 'Missed' ? 'bg-rose-50 text-rose-500' : 
                    'bg-indigo-50 text-indigo-600'
                  }`}>
                    {med.route === 'IV Infusion' ? <Syringe size={24} /> : <Pill size={24} />}
                  </div>
                  <div>
                    <h3 className={`text-lg font-bold ${med.status === 'Given' ? 'text-slate-400 line-through' : 'text-slate-900'}`}>
                      {med.name} <span className="text-sm font-medium text-slate-500 ml-1">{med.dosage}</span>
                    </h3>
                    <div className="flex flex-wrap gap-3 mt-1.5">
                       <span className="text-xs font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md uppercase tracking-tighter">Route: {med.route}</span>
                       {med.status === 'Given' && (
                         <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
                           <CheckCircle2 size={12}/> Administered by {med.adminBy}
                         </span>
                       )}
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="sm:pl-6 flex items-center gap-3">
                  {med.status === 'Pending' ? (
                    <>
                      <button className="p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-xl transition-all" title="Refused/Held">
                        <XCircle size={20} />
                      </button>
                      <button 
                        onClick={() => handleAdminister(med.id)}
                        className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl text-xs font-black hover:bg-indigo-700 shadow-md shadow-indigo-100 transition-all flex items-center gap-2"
                      >
                        Confirm Given <ChevronRight size={14}/>
                      </button>
                    </>
                  ) : (
                    <button className="p-2 text-slate-300 hover:text-slate-600 rounded-xl">
                       <MoreVertical size={20} />
                    </button>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="p-6 bg-slate-50/50 border-t border-slate-100 text-center">
             <p className="text-xs text-slate-400 font-bold uppercase tracking-widest flex items-center justify-center gap-2">
                <Info size={14}/> Double-verify patient UHID before administration
             </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default MedicationAdministration;