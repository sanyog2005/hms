import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  User, Clock, AlertTriangle, Thermometer, 
  HeartPulse, Activity, FileText, Search, 
  Plus, X, Save, CheckCircle2, Stethoscope,
  Pill, History, ChevronRight
} from 'lucide-react';

// --- Mock Data ---
const PATIENT = {
  id: 'PT-8495',
  name: 'Emily Chen',
  age: 42,
  gender: 'Female',
  bloodGroup: 'A-',
  allergies: ['Penicillin', 'Peanuts'],
  chronicConditions: ['Asthma'],
  vitals: {
    bp: '118/76',
    hr: '112 bpm',
    temp: '99.1°F',
    spo2: '98%',
    weight: '64 kg',
    height: '165 cm'
  },
  pastVisits: [
    { date: 'Feb 10, 2026', reason: 'Routine Checkup', doctor: 'Dr. Sarah Jenkins' },
    { date: 'Nov 22, 2025', reason: 'Severe Asthma Exacerbation', doctor: 'Dr. Marcus Webb' }
  ]
};

const DIAGNOSIS_DB = [
  'Essential Hypertension (I10)', 
  'Type 2 Diabetes Mellitus (E11)', 
  'Acute Bronchitis (J20.9)', 
  'Palpitations (R00.2)',
  'Supraventricular Tachycardia (I47.1)',
  'Generalized Anxiety Disorder (F41.1)'
];

// --- Sub-Components ---

const VitalBox = ({ label, value, icon: Icon, colorClass }) => (
  <div className="bg-slate-50 border border-slate-100 p-3 rounded-xl flex items-center gap-3">
    <div className={`p-2 rounded-lg ${colorClass} bg-opacity-10 shrink-0`}>
      <Icon size={16} className={colorClass.replace('bg-', 'text-')} />
    </div>
    <div>
      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{label}</p>
      <p className="text-sm font-bold text-slate-800">{value}</p>
    </div>
  </div>
);

// --- Main Consultation Component ---

const ConsultationPage = () => {
  const [activeDiagnoses, setActiveDiagnoses] = useState(['Palpitations (R00.2)']);
  const [diagSearch, setDiagSearch] = useState('');
  
  const [notes, setNotes] = useState({
    symptoms: 'Patient reports feeling heart racing starting last night. Mild shortness of breath. No chest pain.',
    examination: '',
    plan: ''
  });

  // Handle Diagnosis Addition
  const filteredDb = DIAGNOSIS_DB.filter(d => 
    d.toLowerCase().includes(diagSearch.toLowerCase()) && !activeDiagnoses.includes(d)
  );

  const addDiagnosis = (diag) => {
    setActiveDiagnoses([...activeDiagnoses, diag]);
    setDiagSearch('');
  };

  const removeDiagnosis = (diag) => {
    setActiveDiagnoses(activeDiagnoses.filter(d => d !== diag));
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800">
      
      {/* TOP WORKSPACE HEADER */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm mb-6 flex flex-col md:flex-row justify-between items-center gap-4 sticky top-4 z-20">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-indigo-100 text-indigo-700 font-bold text-xl flex items-center justify-center shadow-sm">
            {PATIENT.name.split(' ').map(n=>n[0]).join('')}
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-slate-900">{PATIENT.name}</h1>
            <div className="flex items-center gap-3 text-sm font-medium text-slate-500">
              <span className="flex items-center gap-1"><User size={14}/> {PATIENT.id}</span>
              <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
              <span>{PATIENT.age}y, {PATIENT.gender}</span>
              <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
              <span className="text-rose-600 font-bold">{PATIENT.bloodGroup}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="flex items-center gap-2 px-4 py-2 bg-amber-50 text-amber-700 rounded-lg border border-amber-200 font-bold text-sm shadow-sm">
            <Clock size={16} className="animate-pulse" /> 14:22 mins
          </div>
          <button className="flex-1 md:flex-none px-6 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-bold hover:bg-indigo-700 transition-colors shadow-md shadow-indigo-200 flex items-center justify-center gap-2">
            <Save size={18} /> Complete Consult
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        {/* LEFT COLUMN: Patient Context (Vitals & History) */}
        <div className="xl:col-span-1 flex flex-col gap-6">
          
          {/* Medical Alerts & Status */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-4 flex items-center gap-2">
              <AlertTriangle size={16} className="text-amber-500" /> Clinical Alerts
            </h3>
            
            <div className="space-y-3">
              <div>
                <p className="text-xs font-semibold text-slate-500 mb-1.5">Allergies</p>
                <div className="flex flex-wrap gap-2">
                  {PATIENT.allergies.map(a => (
                    <span key={a} className="px-2.5 py-1 bg-rose-50 text-rose-700 border border-rose-200 rounded-md text-xs font-bold shadow-sm">
                      {a}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="pt-2">
                <p className="text-xs font-semibold text-slate-500 mb-1.5">Chronic Conditions</p>
                <div className="flex flex-wrap gap-2">
                  {PATIENT.chronicConditions.map(c => (
                    <span key={c} className="px-2.5 py-1 bg-amber-50 text-amber-700 border border-amber-200 rounded-md text-xs font-bold shadow-sm">
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Vitals */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex flex-col flex-1">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2">
                <Activity size={16} className="text-emerald-500" /> Current Vitals
              </h3>
              <span className="text-[10px] font-bold text-slate-400 uppercase">Taken 15m ago</span>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              <VitalBox label="Blood Pressure" value={PATIENT.vitals.bp} icon={HeartPulse} colorClass="bg-rose-500" />
              <VitalBox label="Heart Rate" value={PATIENT.vitals.hr} icon={Activity} colorClass="bg-amber-500" />
              <VitalBox label="Temperature" value={PATIENT.vitals.temp} icon={Thermometer} colorClass="bg-orange-500" />
              <VitalBox label="SpO2" value={PATIENT.vitals.spo2} icon={Activity} colorClass="bg-blue-500" />
              <VitalBox label="Weight" value={PATIENT.vitals.weight} icon={User} colorClass="bg-slate-500" />
              <VitalBox label="Height" value={PATIENT.vitals.height} icon={User} colorClass="bg-slate-500" />
            </div>
          </motion.div>

          {/* Past History Snippet */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2">
                <History size={16} className="text-indigo-500" /> Recent History
              </h3>
              <button className="text-xs font-bold text-indigo-600 hover:text-indigo-800">View All</button>
            </div>
            
            <div className="space-y-4 relative before:absolute before:inset-0 before:ml-2 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 before:to-transparent">
              {PATIENT.pastVisits.map((visit, i) => (
                <div key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-4 h-4 rounded-full border border-white bg-indigo-100 text-indigo-500 shadow shrink-0 z-10"></div>
                  <div className="w-[calc(100%-2rem)] md:w-[calc(50%-1.5rem)] bg-slate-50 p-3 rounded-xl border border-slate-100 shadow-sm">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-bold text-slate-800 text-sm">{visit.reason}</span>
                    </div>
                    <p className="text-xs text-slate-500 font-medium">{visit.date} • {visit.doctor}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

        </div>

        {/* RIGHT COLUMN: Action Panel (Diagnosis & Notes) */}
        <div className="xl:col-span-2 flex flex-col gap-6">
          
          {/* Diagnosis Entry */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-5 border-b border-slate-100 bg-slate-50/50">
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Stethoscope size={18} className="text-indigo-500" /> Diagnosis Assessment
              </h2>
            </div>
            
            <div className="p-5 space-y-4">
              {/* Active Diagnoses Pills */}
              <div className="flex flex-wrap gap-2 min-h-[32px]">
                <AnimatePresence>
                  {activeDiagnoses.map(diag => (
                    <motion.div 
                      initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.8, opacity: 0 }}
                      key={diag} 
                      className="px-3 py-1.5 bg-indigo-50 text-indigo-700 border border-indigo-200 rounded-lg text-sm font-bold shadow-sm flex items-center gap-2"
                    >
                      {diag}
                      <button onClick={() => removeDiagnosis(diag)} className="p-0.5 hover:bg-indigo-200 rounded-full transition-colors">
                        <X size={14} />
                      </button>
                    </motion.div>
                  ))}
                  {activeDiagnoses.length === 0 && (
                    <span className="text-sm text-slate-400 italic flex items-center">No primary diagnosis added yet.</span>
                  )}
                </AnimatePresence>
              </div>

              {/* Diagnosis Search Bar */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" 
                  placeholder="Search ICD-10 codes or conditions..." 
                  value={diagSearch}
                  onChange={(e) => setDiagSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all text-sm shadow-sm"
                />
                
                {/* Search Dropdown */}
                {diagSearch && filteredDb.length > 0 && (
                  <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-slate-200 rounded-xl shadow-xl z-30 overflow-hidden">
                    {filteredDb.map(d => (
                      <button 
                        key={d} 
                        onClick={() => addDiagnosis(d)}
                        className="w-full text-left px-4 py-3 text-sm font-medium text-slate-700 hover:bg-indigo-50 hover:text-indigo-700 border-b border-slate-50 last:border-0 transition-colors flex items-center justify-between"
                      >
                        {d} <Plus size={16} />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>

          {/* Clinical Notes (SOAP Format) */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col flex-1">
            <div className="p-5 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <FileText size={18} className="text-emerald-500" /> Clinical Notes (SOAP)
              </h2>
              <span className="text-xs text-slate-500 font-medium flex items-center gap-1">
                <CheckCircle2 size={12} className="text-emerald-500"/> Auto-saving
              </span>
            </div>
            
            <div className="p-5 space-y-6 flex-1 overflow-y-auto">
              
              {/* Subjective / Symptoms */}
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 uppercase tracking-wider flex items-center gap-2">
                  <span className="w-5 h-5 rounded bg-slate-100 flex items-center justify-center text-slate-500 text-xs">S</span>
                  Subjective / Symptoms
                </label>
                <textarea 
                  value={notes.symptoms}
                  onChange={(e) => setNotes({...notes, symptoms: e.target.value})}
                  placeholder="Patient's chief complaint and history of present illness..."
                  className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all text-sm text-slate-800 resize-none h-24 shadow-inner"
                />
              </div>

              {/* Objective / Examination */}
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 uppercase tracking-wider flex items-center gap-2">
                  <span className="w-5 h-5 rounded bg-slate-100 flex items-center justify-center text-slate-500 text-xs">O</span>
                  Objective / Examination
                </label>
                <textarea 
                  value={notes.examination}
                  onChange={(e) => setNotes({...notes, examination: e.target.value})}
                  placeholder="Physical examination findings, lab results reviewed..."
                  className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all text-sm text-slate-800 resize-none h-32 shadow-inner"
                />
              </div>

              {/* Plan / Treatment */}
              <div className="space-y-2">
                <div className="flex justify-between items-end mb-2">
                  <label className="text-sm font-bold text-slate-700 uppercase tracking-wider flex items-center gap-2">
                    <span className="w-5 h-5 rounded bg-slate-100 flex items-center justify-center text-slate-500 text-xs">P</span>
                    Treatment Plan
                  </label>
                  <button className="text-xs font-bold text-indigo-600 hover:text-indigo-800 bg-indigo-50 px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors">
                    <Pill size={14}/> Add E-Prescription
                  </button>
                </div>
                <textarea 
                  value={notes.plan}
                  onChange={(e) => setNotes({...notes, plan: e.target.value})}
                  placeholder="Medication adjustments, follow-up instructions, referrals..."
                  className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all text-sm text-slate-800 resize-none h-32 shadow-inner"
                />
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
};

export default ConsultationPage;