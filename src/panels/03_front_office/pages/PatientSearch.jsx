import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, User, Phone, Calendar, 
  MapPin, Clock, ChevronRight, Activity,
  Filter, UserCircle, CreditCard, History,
  CheckCircle2, XCircle, AlertCircle, FileText,
  Plus, UserPlus, MoreVertical
} from 'lucide-react';

// --- Quick Action ID Mapping ---
// These are useful for analytics tracking or automated testing
const ACTION_IDS = {
  SEARCH_INPUT: 'patient-search-main',
  FILTER_TOGGLE: 'btn-search-filter',
  QUICK_BILLING: 'btn-action-billing',
  VIEW_CLINICAL_FILE: 'btn-action-view-file',
  ADD_APPOINTMENT: 'btn-quick-add-appt',
  MARK_CHECKIN: 'btn-quick-checkin',
  REGISTER_NEW: 'btn-register-new-patient'
};

// --- Expanded Mock Data ---
const PATIENTS_DB = [
  { 
    id: 'UHID-2026-8842', 
    name: 'Rajesh Kumar', 
    phone: '+91 98765-43210', 
    age: 45, 
    gender: 'Male', 
    blood: 'O+', 
    address: 'Sector 4, Dwarka, New Delhi',
    appointments: [
      { date: 'Mar 15, 2026', time: '10:00 AM', doctor: 'Dr. Sarah Jenkins', type: 'Consultation', status: 'Scheduled' },
      { date: 'Feb 12, 2026', time: '09:30 AM', doctor: 'Dr. Sarah Jenkins', type: 'Follow-up', status: 'Completed' }
    ]
  },
  { 
    id: 'UHID-2026-1120', 
    name: 'Smriti Irani', 
    phone: '+91 91234-56789', 
    age: 38, 
    gender: 'Female', 
    blood: 'B-', 
    address: 'Bandra West, Mumbai',
    appointments: [
      { date: 'Mar 18, 2026', time: '11:15 AM', doctor: 'Dr. Rahul Verma', type: 'Consultation', status: 'Scheduled' }
    ]
  },
  { 
    id: 'UHID-2026-5540', 
    name: 'Amit Patel', 
    phone: '+91 99887-76655', 
    age: 29, 
    gender: 'Male', 
    blood: 'A+', 
    address: 'Satellite Area, Ahmedabad',
    appointments: [
      { date: 'Mar 12, 2026', time: '10:45 AM', doctor: 'Dr. Priya Singh', type: 'Vaccination', status: 'Completed' }
    ]
  },
  { 
    id: 'UHID-2026-3391', 
    name: 'Vikram Malhotra', 
    phone: '+91 98221-11002', 
    age: 52, 
    gender: 'Male', 
    blood: 'AB+', 
    address: 'Indiranagar, Bangalore',
    appointments: [
      { date: 'Mar 20, 2026', time: '02:00 PM', doctor: 'Dr. Vikram Das', type: 'Surgery Follow-up', status: 'Scheduled' }
    ]
  },
  { 
    id: 'UHID-2026-7721', 
    name: 'Ananya Joshi', 
    phone: '+91 95544-33221', 
    age: 24, 
    gender: 'Female', 
    blood: 'O-', 
    address: 'Kothrud, Pune',
    appointments: [
      { date: 'Mar 14, 2026', time: '04:30 PM', doctor: 'Dr. Rahul Verma', type: 'Consultation', status: 'Scheduled' }
    ]
  }
];

// --- Sub-Components ---

const AppointmentRow = ({ apt }) => (
  <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100 hover:border-indigo-200 transition-colors">
    <div className="flex items-center gap-3">
      <div className={`p-2 rounded-lg ${
        apt.status === 'Completed' ? 'bg-emerald-100 text-emerald-600' : 
        apt.status === 'Cancelled' ? 'bg-rose-100 text-rose-600' : 
        'bg-blue-100 text-blue-600'
      }`}>
        <Calendar size={16} />
      </div>
      <div>
        <p className="text-sm font-bold text-slate-800">{apt.date}</p>
        <p className="text-xs text-slate-500">{apt.type} • {apt.doctor}</p>
      </div>
    </div>
    <div className="text-right">
      <p className="text-xs font-bold text-slate-700">{apt.time}</p>
      <span className={`text-[10px] font-bold uppercase tracking-wider ${
        apt.status === 'Completed' ? 'text-emerald-500' : 
        apt.status === 'Cancelled' ? 'text-rose-500' : 
        'text-blue-500'
      }`}>
        {apt.status}
      </span>
    </div>
  </div>
);

// --- Main Page Component ---

const PatientSearch = () => {
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState(null);

  const filteredPatients = useMemo(() => {
    if (!query) return [];
    const lowerQuery = query.toLowerCase();
    return PATIENTS_DB.filter(p => 
      p.name.toLowerCase().includes(lowerQuery) || 
      p.id.toLowerCase().includes(lowerQuery) ||
      p.phone.includes(query)
    );
  }, [query]);

  const activePatient = useMemo(() => 
    PATIENTS_DB.find(p => p.id === selectedId), 
  [selectedId]);

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4 max-w-6xl mx-auto">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Patient Registry Lookup</h1>
          <p className="text-slate-500 text-sm mt-1">Search the central database for patient records and appointment status.</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 bg-indigo-50 text-indigo-700 rounded-lg border border-indigo-100 font-bold text-xs">
          <Activity size={14} className="animate-pulse" /> Live DB Connected
        </div>
      </div>

      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-8">
        
        {/* LEFT COLUMN: Search & Results */}
        <div className="flex-1 space-y-6">
          
          {/* Search Bar */}
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
              <Search className="h-6 w-6 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
            </div>
            <input 
              id={ACTION_IDS.SEARCH_INPUT}
              type="text"
              className="block w-full pl-14 pr-4 py-5 bg-white border-2 border-slate-100 rounded-[2rem] text-lg font-medium shadow-xl shadow-slate-200/50 focus:border-indigo-500 focus:ring-0 transition-all outline-none"
              placeholder="Search by UHID, Name, or Mobile Number..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-2">
               <button id={ACTION_IDS.FILTER_TOGGLE} className="p-2 text-slate-400 hover:bg-slate-50 rounded-full transition-colors">
                  <Filter size={20}/>
               </button>
            </div>
          </div>

          {/* Results List */}
          <div className="space-y-3">
            <AnimatePresence>
              {filteredPatients.map((p) => (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="relative group"
                >
                  <button
                    onClick={() => setSelectedId(p.id)}
                    className={`w-full text-left p-5 rounded-3xl border-2 transition-all flex items-center justify-between ${
                      selectedId === p.id 
                      ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg shadow-indigo-200' 
                      : 'bg-white border-transparent hover:border-indigo-100 shadow-sm'
                    }`}
                  >
                    <div className="flex items-center gap-5">
                      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-bold text-xl ${
                        selectedId === p.id ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'
                      }`}>
                        {p.name.charAt(0)}
                      </div>
                      <div>
                        <h3 className={`font-black text-lg ${selectedId === p.id ? 'text-white' : 'text-slate-900'}`}>
                          {p.name}
                        </h3>
                        <div className={`flex items-center gap-3 text-sm mt-0.5 ${selectedId === p.id ? 'text-indigo-100' : 'text-slate-500'}`}>
                          <span className="font-mono font-bold tracking-tight">{p.id}</span>
                          <span className="flex items-center gap-1"><Phone size={12}/> {p.phone}</span>
                        </div>
                      </div>
                    </div>

                    {/* Quick Inline Actions */}
                    <div className="flex items-center gap-2">
                       <button 
                        id={`${ACTION_IDS.MARK_CHECKIN}-${p.id}`}
                        onClick={(e) => { e.stopPropagation(); alert(`Checked in ${p.name}`); }}
                        className={`p-2 rounded-xl border transition-all opacity-0 group-hover:opacity-100 ${
                          selectedId === p.id ? 'bg-white/20 border-white/40 text-white' : 'bg-slate-50 border-slate-200 text-slate-500 hover:text-indigo-600'
                        }`}
                        title="Quick Check-in"
                       >
                         <CheckCircle2 size={18} />
                       </button>
                       <ChevronRight className={selectedId === p.id ? 'text-white' : 'text-slate-300'} />
                    </div>
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>

            {!query && (
              <div className="py-20 text-center bg-white rounded-[2.5rem] border-2 border-dashed border-slate-200">
                <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <UserSearchIcon className="text-slate-300" />
                </div>
                <h3 className="text-slate-400 font-bold">Start typing to find a patient record</h3>
                <p className="text-slate-300 text-sm mt-1">Search results will update in real-time.</p>
              </div>
            )}

            {query && filteredPatients.length === 0 && (
              <div className="py-20 text-center">
                <AlertCircle className="mx-auto text-slate-300 mb-2" size={40} />
                <p className="text-slate-500 font-bold">No matching patient found.</p>
                <button 
                  id={ACTION_IDS.REGISTER_NEW}
                  className="mt-4 text-indigo-600 font-bold text-sm hover:underline flex items-center gap-2 mx-auto"
                >
                  <UserPlus size={16}/> Register New Patient?
                </button>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: Info & Appointments Panel */}
        <div className="w-full lg:w-96">
          <AnimatePresence mode="wait">
            {activePatient ? (
              <motion.div
                key={activePatient.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="bg-white rounded-[2.5rem] border border-slate-200 shadow-xl overflow-hidden sticky top-8"
              >
                {/* Header Profile Section */}
                <div className="p-8 pb-6 bg-indigo-50 border-b border-indigo-100">
                  <div className="flex justify-between items-start mb-6">
                    <div className="w-20 h-20 rounded-3xl bg-white shadow-sm flex items-center justify-center text-indigo-600 font-black text-3xl">
                      {activePatient.name.charAt(0)}
                    </div>
                    <button className="p-2 hover:bg-indigo-100 rounded-xl text-indigo-600 transition-colors">
                      <UserCircle size={24} />
                    </button>
                  </div>
                  <h2 className="text-2xl font-black text-slate-900">{activePatient.name}</h2>
                  <p className="text-sm font-bold text-indigo-600 font-mono mt-1">{activePatient.id}</p>
                </div>

                {/* Info List */}
                <div className="p-8 space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Age / Gender</p>
                      <p className="text-sm font-bold text-slate-800">{activePatient.age}y • {activePatient.gender}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Blood Group</p>
                      <p className="text-sm font-bold text-rose-600">{activePatient.blood}</p>
                    </div>
                    <div className="col-span-2 space-y-1">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Address</p>
                      <p className="text-sm font-bold text-slate-700 leading-relaxed flex items-start gap-2 pt-1">
                        <MapPin size={16} className="text-slate-400 shrink-0 mt-0.5" />
                        {activePatient.address}
                      </p>
                    </div>
                  </div>

                  {/* Appointment History Snippet */}
                  <div className="pt-6 border-t border-slate-100">
                    <div className="flex justify-between items-center mb-4">
                      <h4 className="text-sm font-black text-slate-800 uppercase tracking-widest flex items-center gap-2">
                        <History size={16} className="text-indigo-500" /> Appointments
                      </h4>
                      <button 
                        id={`${ACTION_IDS.ADD_APPOINTMENT}-${activePatient.id}`}
                        className="p-1 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                      >
                         <Plus size={18}/>
                      </button>
                    </div>
                    <div className="space-y-3">
                      {activePatient.appointments.map((apt, i) => (
                        <AppointmentRow key={i} apt={apt} />
                      ))}
                    </div>
                  </div>

                  {/* Main Actions */}
                  <div className="pt-4 grid grid-cols-1 gap-2">
                    <button 
                      id={ACTION_IDS.QUICK_BILLING}
                      className="w-full py-3 bg-indigo-600 text-white rounded-2xl font-bold text-sm shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all flex items-center justify-center gap-2"
                    >
                      <CreditCard size={18} /> Quick Billing
                    </button>
                    <button 
                      id={ACTION_IDS.VIEW_CLINICAL_FILE}
                      className="w-full py-3 bg-white border border-slate-200 text-slate-600 rounded-2xl font-bold text-sm hover:bg-slate-50 transition-all"
                    >
                      View Full Clinical File
                    </button>
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="hidden lg:flex h-[600px] items-center justify-center bg-slate-100/50 rounded-[2.5rem] border-2 border-dashed border-slate-200 text-center p-8">
                <div className="space-y-4">
                  <User size={48} className="mx-auto text-slate-300" />
                  <p className="text-slate-400 font-bold">Select a patient from the results to view their full profile.</p>
                </div>
              </div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
};

// Custom Icon for Search
const UserSearchIcon = ({ className }) => (
  <svg className={className} width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/><circle cx="11" cy="11" r="3"/></svg>
);

export default PatientSearch;