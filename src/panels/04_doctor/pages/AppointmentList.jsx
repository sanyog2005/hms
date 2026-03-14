import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, Calendar, Clock, User, FileText, 
  Activity, CheckCircle2, XCircle, AlertCircle,
  Play, Check, Edit3, ChevronRight, Thermometer,
  HeartPulse, FilePlus
} from 'lucide-react';

// --- Mock Data ---
const APPOINTMENTS = [
  {
    id: 'APT-1042',
    patient: { id: 'PT-8492', name: 'John Doe', age: 58, gender: 'Male', phone: '+1 (555) 123-4567' },
    date: 'Mar 12, 2026',
    time: '09:00 AM',
    type: 'Follow-up',
    status: 'Completed',
    chiefComplaint: 'Review post-angioplasty recovery and adjust medications.',
    vitals: { bp: '135/85', hr: '82 bpm', temp: '98.6°F' },
    consultationNotes: 'Patient doing well. No chest pain. BP slightly elevated, increased Lisinopril to 20mg.'
  },
  {
    id: 'APT-1043',
    patient: { id: 'PT-8495', name: 'Emily Chen', age: 42, gender: 'Female', phone: '+1 (555) 234-5678' },
    date: 'Mar 12, 2026',
    time: '10:30 AM',
    type: 'Consultation',
    status: 'In Progress',
    chiefComplaint: 'Frequent palpitations and shortness of breath during exertion.',
    vitals: { bp: '118/76', hr: '112 bpm', temp: '99.1°F' },
    consultationNotes: ''
  },
  {
    id: 'APT-1044',
    patient: { id: 'PT-8510', name: 'Michael Brown', age: 65, gender: 'Male', phone: '+1 (555) 345-6789' },
    date: 'Mar 12, 2026',
    time: '11:15 AM',
    type: 'Test Review',
    status: 'Upcoming',
    chiefComplaint: 'Review recent Echocardiogram and lipid panel results.',
    vitals: null,
    consultationNotes: ''
  },
  {
    id: 'APT-1045',
    patient: { id: 'PT-8522', name: 'Sarah Connor', age: 50, gender: 'Female', phone: '+1 (555) 456-7890' },
    date: 'Mar 12, 2026',
    time: '02:00 PM',
    type: 'Routine',
    status: 'Upcoming',
    chiefComplaint: 'Annual cardiology check-up.',
    vitals: null,
    consultationNotes: ''
  },
  {
    id: 'APT-1046',
    patient: { id: 'PT-8531', name: 'David Smith', age: 71, gender: 'Male', phone: '+1 (555) 567-8901' },
    date: 'Mar 12, 2026',
    time: '03:30 PM',
    type: 'Consultation',
    status: 'Cancelled',
    chiefComplaint: 'Referred for murmur evaluation.',
    vitals: null,
    consultationNotes: 'Patient called to cancel due to travel conflicts.'
  }
];

const TABS = ['Upcoming', 'Completed', 'All'];

// --- Sub-Components ---

const StatusBadge = ({ status }) => {
  const config = {
    'Completed': 'bg-emerald-50 text-emerald-700 border-emerald-200',
    'In Progress': 'bg-indigo-50 text-indigo-700 border-indigo-200 animate-pulse',
    'Upcoming': 'bg-blue-50 text-blue-700 border-blue-200',
    'Cancelled': 'bg-slate-100 text-slate-500 border-slate-200',
  };
  
  const icons = {
    'Completed': <CheckCircle2 size={12}/>,
    'In Progress': <Activity size={12}/>,
    'Upcoming': <Clock size={12}/>,
    'Cancelled': <XCircle size={12}/>,
  };

  return (
    <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wide border flex items-center gap-1 w-max ${config[status] || config['Upcoming']}`}>
      {icons[status]} {status}
    </span>
  );
};

// --- Main Dashboard Component ---

const AppointmentList = () => {
  const [activeTab, setActiveTab] = useState('Upcoming');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeAptId, setActiveAptId] = useState(APPOINTMENTS[1].id); // Default to 'In Progress'

  const activeApt = APPOINTMENTS.find(a => a.id === activeAptId);

  // Filter Logic
  const filteredAppointments = useMemo(() => {
    return APPOINTMENTS.filter(apt => {
      const matchesSearch = apt.patient.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            apt.id.toLowerCase().includes(searchQuery.toLowerCase());
      
      let matchesTab = true;
      if (activeTab === 'Upcoming') {
        matchesTab = apt.status === 'Upcoming' || apt.status === 'In Progress';
      } else if (activeTab === 'Completed') {
        matchesTab = apt.status === 'Completed';
      }
      
      return matchesSearch && matchesTab;
    });
  }, [searchQuery, activeTab]);

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Appointments</h1>
          <p className="text-slate-500 text-sm mt-1">Manage your daily schedule, consultation statuses, and patient queue.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-5 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl text-sm font-medium hover:bg-slate-50 transition-colors shadow-sm flex items-center gap-2">
            <Calendar size={18} /> View Calendar
          </button>
        </div>
      </div>

      {/* MASTER-DETAIL LAYOUT */}
      <div className="flex flex-col lg:flex-row gap-6">
        
        {/* LEFT PANEL: Appointment Queue */}
        <div className="w-full lg:w-96 flex-shrink-0 flex flex-col gap-4">
          
          {/* Search & Tabs */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input 
                type="text" 
                placeholder="Search patient or ID..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all text-sm" 
              />
            </div>
            
            <div className="flex gap-2 bg-slate-100 p-1 rounded-lg">
              {TABS.map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex-1 py-1.5 text-xs font-bold rounded-md transition-all ${
                    activeTab === tab ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Queue List */}
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm flex-1 flex flex-col min-h-[500px]">
            <div className="px-4 py-3 border-b border-slate-100 bg-slate-50 flex justify-between items-center">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Queue</span>
              <span className="bg-indigo-100 text-indigo-700 py-0.5 px-2 rounded-full text-[10px] font-bold">{filteredAppointments.length}</span>
            </div>
            
            <div className="flex-1 overflow-y-auto custom-scrollbar p-2 space-y-1">
              {filteredAppointments.map(apt => {
                const isActive = activeAptId === apt.id;
                
                return (
                  <button
                    key={apt.id}
                    onClick={() => setActiveAptId(apt.id)}
                    className={`w-full text-left p-3 rounded-xl transition-all flex items-start gap-3 group ${
                      isActive ? 'bg-indigo-50 border border-indigo-100 shadow-sm' : 'hover:bg-slate-50 border border-transparent'
                    }`}
                  >
                    <div className="w-14 shrink-0 text-center py-1.5 bg-white border border-slate-100 rounded-lg shadow-sm">
                      <p className={`text-sm font-bold ${isActive ? 'text-indigo-600' : 'text-slate-700'}`}>{apt.time.split(' ')[0]}</p>
                      <p className="text-[9px] font-bold text-slate-400 uppercase">{apt.time.split(' ')[1]}</p>
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start mb-1">
                        <h3 className={`font-bold text-sm truncate ${isActive ? 'text-indigo-900' : 'text-slate-800'}`}>{apt.patient.name}</h3>
                      </div>
                      <p className="text-xs text-slate-500 truncate mb-1.5">{apt.type}</p>
                      <StatusBadge status={apt.status} />
                    </div>
                  </button>
                );
              })}
              
              {filteredAppointments.length === 0 && (
                <div className="p-8 text-center text-slate-500 text-sm">
                  No appointments found for this filter.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* RIGHT PANEL: Consultation Workspace */}
        <div className="flex-1 bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col min-h-[700px] overflow-hidden">
          <AnimatePresence mode="wait">
            {activeApt && (
              <motion.div
                key={activeAptId}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col h-full"
              >
                
                {/* Consultation Header */}
                <div className="p-6 sm:p-8 border-b border-slate-100 bg-slate-50/50">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6">
                    
                    <div className="flex items-start gap-5">
                      <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-indigo-600 bg-indigo-100 text-xl font-bold shadow-sm shrink-0">
                         {activeApt.patient.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div className="pt-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h2 className="text-2xl font-bold text-slate-900">{activeApt.patient.name}</h2>
                          <StatusBadge status={activeApt.status} />
                        </div>
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-600 font-medium">
                          <span className="flex items-center gap-1.5"><User size={14} className="text-slate-400"/> {activeApt.patient.id}</span>
                          <span className="flex items-center gap-1.5"><Clock size={14} className="text-slate-400"/> {activeApt.patient.age} yrs, {activeApt.patient.gender}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex sm:flex-col gap-2 shrink-0">
                      {activeApt.status === 'Upcoming' && (
                        <button className="px-5 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-medium hover:bg-indigo-700 transition-colors shadow-md shadow-indigo-200 flex items-center justify-center gap-2">
                          <Play size={16} fill="currentColor" /> Start Consultation
                        </button>
                      )}
                      {activeApt.status === 'In Progress' && (
                        <button className="px-5 py-2.5 bg-emerald-600 text-white rounded-xl text-sm font-medium hover:bg-emerald-700 transition-colors shadow-md shadow-emerald-200 flex items-center justify-center gap-2">
                          <Check size={18} /> Mark Completed
                        </button>
                      )}
                      <button className="px-4 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl text-sm font-bold hover:bg-slate-50 transition-colors shadow-sm flex items-center justify-center gap-2">
                        View Full History
                      </button>
                    </div>

                  </div>
                </div>

                {/* Consultation Workspace Content */}
                <div className="flex-1 overflow-y-auto p-6 bg-slate-50/30 space-y-6">
                  
                  {/* Appointment Context Info */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-sm">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1"><FileText size={12}/> Chief Complaint / Reason</p>
                      <p className="text-sm font-semibold text-slate-800">{activeApt.chiefComplaint}</p>
                    </div>

                    <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-sm">
                       <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-1"><Activity size={12}/> Vitals (Triage)</p>
                       {activeApt.vitals ? (
                         <div className="grid grid-cols-3 gap-2">
                           <div>
                             <p className="text-xs text-slate-500 font-medium flex items-center gap-1"><HeartPulse size={12} className="text-rose-500"/> BP</p>
                             <p className="font-bold text-slate-800 text-sm mt-0.5">{activeApt.vitals.bp}</p>
                           </div>
                           <div>
                             <p className="text-xs text-slate-500 font-medium flex items-center gap-1"><Activity size={12} className="text-amber-500"/> HR</p>
                             <p className="font-bold text-slate-800 text-sm mt-0.5">{activeApt.vitals.hr}</p>
                           </div>
                           <div>
                             <p className="text-xs text-slate-500 font-medium flex items-center gap-1"><Thermometer size={12} className="text-orange-500"/> Temp</p>
                             <p className="font-bold text-slate-800 text-sm mt-0.5">{activeApt.vitals.temp}</p>
                           </div>
                         </div>
                       ) : (
                         <p className="text-sm text-slate-500 italic">Vitals not recorded yet.</p>
                       )}
                    </div>
                  </div>

                  {/* Consultation Notes Area */}
                  <div className="bg-white border border-slate-200 rounded-xl shadow-sm flex flex-col h-64">
                    <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50 rounded-t-xl">
                      <h3 className="font-bold text-slate-800 flex items-center gap-2">
                        <Edit3 size={16} className="text-indigo-500"/> Consultation Notes
                      </h3>
                      {activeApt.status === 'Completed' && (
                        <span className="text-xs text-slate-500 font-medium flex items-center gap-1">
                          <CheckCircle2 size={12} className="text-emerald-500"/> Saved automatically
                        </span>
                      )}
                    </div>
                    
                    <div className="flex-1 p-4">
                      {activeApt.status === 'Completed' || activeApt.status === 'Cancelled' ? (
                        <div className="w-full h-full text-sm text-slate-700 whitespace-pre-wrap">
                          {activeApt.consultationNotes || <span className="text-slate-400 italic">No notes recorded for this session.</span>}
                        </div>
                      ) : (
                        <textarea 
                          className="w-full h-full resize-none outline-none text-sm text-slate-800 placeholder-slate-400"
                          placeholder="Type clinical notes, observations, and treatment plans here..."
                          defaultValue={activeApt.consultationNotes}
                        ></textarea>
                      )}
                    </div>
                  </div>

                  {/* Quick Actions (only show if in progress) */}
                  {activeApt.status === 'In Progress' && (
                    <div className="flex gap-3 pt-2">
                      <button className="px-4 py-2 bg-indigo-50 text-indigo-700 rounded-lg text-sm font-bold hover:bg-indigo-100 transition-colors flex items-center gap-2">
                        <FilePlus size={16}/> Prescribe Medication
                      </button>
                      <button className="px-4 py-2 bg-indigo-50 text-indigo-700 rounded-lg text-sm font-bold hover:bg-indigo-100 transition-colors flex items-center gap-2">
                        <Activity size={16}/> Order Lab Tests
                      </button>
                    </div>
                  )}

                </div>

              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
};

export default AppointmentList;