import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ClipboardEdit, History, Plus, Search, 
  MessageSquare, User, Clock, CheckCircle2, 
  AlertCircle, Activity, Save, Filter,
  TrendingUp, TrendingDown, Minus, ChevronRight,
  Stethoscope, ShieldAlert, FileText
} from 'lucide-react';

// --- Mock Data ---
const PATIENT = {
  id: 'UHID-2026-8842',
  name: 'Rajesh Kumar',
  age: 45,
  gender: 'Male',
  bed: 'ICU-02',
  currentCondition: 'Stable'
};

const NOTES_HISTORY = [
  { 
    id: 1, 
    date: 'Mar 13, 2026', 
    time: '11:30 AM', 
    author: 'Staff Nurse Emily', 
    condition: 'Stable', 
    text: 'Patient resting comfortably. Pain level reported at 2/10. Surgical site dressing is clean and dry. Vitals within normal limits.',
    category: 'Routine Observation'
  },
  { 
    id: 2, 
    date: 'Mar 13, 2026', 
    time: '08:15 AM', 
    author: 'Staff Nurse Sarah', 
    condition: 'Improving', 
    text: 'Completed morning sponge bath. Patient expressed interest in sitting up in chair. Incentive spirometry performed with good effort.',
    category: 'Personal Care'
  },
  { 
    id: 3, 
    date: 'Mar 12, 2026', 
    time: '10:00 PM', 
    author: 'Nurse John Doe', 
    condition: 'Stable', 
    text: 'Administered prescribed IV antibiotics. No adverse reactions noted. Breath sounds clear bilaterally.',
    category: 'Medication Admin'
  }
];

// --- Sub-Components ---

const ConditionButton = ({ label, current, onSelect, color, icon: Icon }) => (
  <button 
    onClick={() => onSelect(label)}
    className={`flex-1 flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all ${
      current === label 
      ? `${color} border-current shadow-lg scale-105` 
      : 'bg-white border-slate-100 text-slate-400 hover:border-slate-200'
    }`}
  >
    <Icon size={20} />
    <span className="text-[10px] font-black uppercase tracking-wider">{label}</span>
  </button>
);

// --- Main Page Component ---

const NursingNotes = () => {
  const [condition, setCondition] = useState(PATIENT.currentCondition);
  const [noteText, setNoteText] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSaveNote = () => {
    if (!noteText) return;
    setIsSaving(true);
    // Simulate API call
    setTimeout(() => {
      setIsSaving(false);
      setNoteText('');
      alert("Clinical Note Saved Successfully");
    }, 800);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 max-w-7xl mx-auto">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-indigo-600 flex items-center justify-center text-white shadow-lg shadow-indigo-200">
            <User size={28} />
          </div>
          <div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">{PATIENT.name}</h1>
            <p className="text-slate-500 text-sm font-medium flex items-center gap-2">
              <span className="font-mono">{PATIENT.id}</span> • Bed: <span className="text-indigo-600 font-bold">{PATIENT.bed}</span>
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-5 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl text-sm font-bold shadow-sm hover:bg-slate-50 transition-all">
            Patient File
          </button>
          <button className="px-5 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-bold shadow-md shadow-indigo-200 hover:bg-indigo-700 transition-all">
            Handover Report
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 xl:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: Entry Form (5 cols) */}
        <div className="xl:col-span-5 space-y-6">
          
          {/* Update Condition Card */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
              <h2 className="text-sm font-black text-slate-800 uppercase tracking-widest flex items-center gap-2">
                <Activity size={18} className="text-indigo-600" /> Patient Status
              </h2>
              <span className="text-[10px] font-bold bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full uppercase">Update Required</span>
            </div>
            <div className="p-6">
              <p className="text-xs font-bold text-slate-400 uppercase mb-4">Select Current Condition</p>
              <div className="flex gap-2">
                <ConditionButton label="Critical" current={condition} onSelect={setCondition} color="bg-rose-50 text-rose-600" icon={ShieldAlert} />
                <ConditionButton label="Guarded" current={condition} onSelect={setCondition} color="bg-amber-50 text-amber-600" icon={AlertCircle} />
                <ConditionButton label="Stable" current={condition} onSelect={setCondition} color="bg-blue-50 text-blue-600" icon={Minus} />
                <ConditionButton label="Improving" current={condition} onSelect={setCondition} color="bg-emerald-50 text-emerald-600" icon={TrendingUp} />
              </div>
            </div>
          </motion.div>

          {/* Add Note Card */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden flex-1">
            <div className="p-6 border-b border-slate-100 bg-slate-50/50">
              <h2 className="text-sm font-black text-slate-800 uppercase tracking-widest flex items-center gap-2">
                <ClipboardEdit size={18} className="text-indigo-600" /> New Nursing Note
              </h2>
            </div>
            <div className="p-6 space-y-5">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Observation / Narrative</label>
                <textarea 
                  value={noteText}
                  onChange={(e) => setNoteText(e.target.value)}
                  placeholder="Record patient behavior, pain scores, or clinical observations..."
                  className="w-full h-48 p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none text-sm transition-all resize-none shadow-inner"
                />
              </div>

              <div className="flex gap-2">
                <button className="flex-1 flex items-center justify-center gap-2 py-3 bg-slate-100 text-slate-600 rounded-xl text-xs font-bold hover:bg-slate-200 transition-all">
                  <FileText size={16} /> Attach Scan
                </button>
                <button 
                  onClick={handleSaveNote}
                  disabled={isSaving || !noteText}
                  className="flex-[2] flex items-center justify-center gap-2 py-3 bg-indigo-600 text-white rounded-xl text-xs font-black shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all disabled:bg-slate-300"
                >
                  {isSaving ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <><Save size={16} /> Save Clinical Note</>}
                </button>
              </div>
            </div>
          </motion.div>

        </div>

        {/* RIGHT COLUMN: Note History (7 cols) */}
        <div className="xl:col-span-7 space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 px-2">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <History size={22} className="text-indigo-600" /> Clinical History
            </h2>
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input 
                type="text" placeholder="Search logs..." 
                value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-xs outline-none focus:ring-2 focus:ring-indigo-500/20 shadow-sm"
              />
            </div>
          </div>

          <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 before:to-transparent">
            <AnimatePresence>
              {NOTES_HISTORY.map((note) => (
                <motion.div 
                  key={note.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group"
                >
                  {/* Timeline Icon */}
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-indigo-50 text-indigo-600 shadow-sm shrink-0 z-10 md:order-1">
                    <MessageSquare size={16} />
                  </div>

                  {/* Content Card */}
                  <div className="w-[calc(100%-3rem)] md:w-[calc(50%-2.5rem)] bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <p className="text-xs font-black text-indigo-600 uppercase tracking-widest">{note.date}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <Clock size={12} className="text-slate-400" />
                          <span className="text-[10px] font-bold text-slate-500 uppercase">{note.time}</span>
                        </div>
                      </div>
                      <span className={`px-2 py-0.5 rounded text-[9px] font-black uppercase border ${
                        note.condition === 'Improving' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' : 'bg-blue-50 text-blue-700 border-blue-100'
                      }`}>
                        {note.condition}
                      </span>
                    </div>

                    <p className="text-sm text-slate-600 leading-relaxed italic mb-4">
                      "{note.text}"
                    </p>

                    <div className="pt-4 border-t border-slate-50 flex justify-between items-center">
                      <div className="flex items-center gap-2">
                         <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-500 uppercase">
                           {note.author.split(' ').pop()[0]}
                         </div>
                         <span className="text-[10px] font-bold text-slate-400">{note.author}</span>
                      </div>
                      <span className="text-[8px] font-black bg-slate-100 text-slate-400 px-2 py-0.5 rounded uppercase">{note.category}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          <div className="py-4 text-center">
            <button className="text-[10px] font-black text-slate-400 hover:text-indigo-600 transition-colors uppercase tracking-widest">
              View Older Records
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default NursingNotes;