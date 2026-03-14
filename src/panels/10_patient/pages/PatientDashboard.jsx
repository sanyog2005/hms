import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Calendar, Clock, FileText, Activity, 
  User, Stethoscope, Video, MapPin, 
  Download, Pill, CheckCircle2, AlertCircle,
  ChevronRight, ArrowRight, ShieldCheck, HeartPulse
} from 'lucide-react';

// --- Mock Data ---
const PATIENT_INFO = {
  name: 'Vikram Malhotra',
  uhid: 'UHID-3391',
  age: 45,
  bloodGroup: 'O+',
  vitals: { bp: '120/80', hr: '72 bpm', weight: '78 kg' }
};

const UPCOMING_APPOINTMENTS = [
  { 
    id: 'APT-2026-001', doctor: 'Dr. Rahul Verma', department: 'Neurology', 
    date: 'Mar 18, 2026', time: '10:30 AM', type: 'In-Person', 
    status: 'Confirmed', location: 'Building B, Floor 3, Room 302',
    notes: 'Follow-up for chronic migraine management. Please bring previous MRI scans.'
  },
  { 
    id: 'APT-2026-002', doctor: 'Dr. Priya Singh', department: 'General Medicine', 
    date: 'Mar 24, 2026', time: '04:00 PM', type: 'Teleconsultation', 
    status: 'Scheduled', link: 'meet.hospital.com/vkr-xyz',
    notes: 'Routine blood test review.'
  }
];

const MEDICAL_HISTORY = [
  { 
    id: 'VIS-2026-092', doctor: 'Dr. Sarah Jenkins', department: 'Cardiology',
    date: 'Feb 10, 2026', diagnosis: 'Mild Hypertension',
    documents: [
      { type: 'Prescription', name: 'Rx_Feb10.pdf', icon: Pill },
      { type: 'Lab Report', name: 'Lipid_Profile_Result.pdf', icon: Activity }
    ],
    summary: 'Patient presented with occasional palpitations. ECG normal. BP slightly elevated. Advised lifestyle modifications and prescribed mild beta-blockers.'
  },
  { 
    id: 'VIS-2025-881', doctor: 'Dr. Vikram Das', department: 'Orthopedics',
    date: 'Nov 22, 2025', diagnosis: 'Sprained Ankle (Right)',
    documents: [
      { type: 'Prescription', name: 'Rx_Nov22.pdf', icon: Pill },
      { type: 'Radiology', name: 'XRay_Ankle.dcm', icon: FileText }
    ],
    summary: 'Inversion injury to right ankle. X-ray shows no fracture. Grade 1 sprain. Advised RICE protocol and 2 weeks of physiotherapy.'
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
      <h3 className="text-2xl font-black text-slate-900">{value}</h3>
      <p className="text-[10px] text-slate-400 font-bold uppercase mt-1">{subtitle}</p>
    </div>
  </div>
);

// --- Main Page Component ---

const PatientDashboard = () => {
  const [viewMode, setViewMode] = useState('appointments'); // 'appointments' | 'history'
  const [activeAptId, setActiveAptId] = useState(UPCOMING_APPOINTMENTS[0].id);
  const [activeVisitId, setActiveVisitId] = useState(MEDICAL_HISTORY[0].id);

  const activeApt = useMemo(() => UPCOMING_APPOINTMENTS.find(a => a.id === activeAptId), [activeAptId]);
  const activeVisit = useMemo(() => MEDICAL_HISTORY.find(v => v.id === activeVisitId), [activeVisitId]);

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 max-w-[1200px] mx-auto">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center border-4 border-white shadow-sm">
            <User size={32} />
          </div>
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">Welcome, {PATIENT_INFO.name.split(' ')[0]}!</h1>
            <p className="text-slate-500 text-sm font-medium mt-1">UHID: {PATIENT_INFO.uhid} • Blood Group: <span className="text-rose-500 font-bold">{PATIENT_INFO.bloodGroup}</span></p>
          </div>
        </div>
        <div className="flex gap-3">
          <button className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-bold shadow-md shadow-indigo-200 hover:bg-indigo-700 transition-all flex items-center gap-2">
            <Calendar size={18} /> Book New Appointment
          </button>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto">
        
        {/* QUICK VITALS / STATS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard title="Upcoming Visits" value={UPCOMING_APPOINTMENTS.length} subtitle="Scheduled appointments" icon={Calendar} color="bg-indigo-500" />
          <StatCard title="Blood Pressure" value={PATIENT_INFO.vitals.bp} subtitle="Last recorded (Feb 10)" icon={HeartPulse} color="bg-rose-500" />
          <StatCard title="Active Prescriptions" value="2" subtitle="Current medications" icon={Pill} color="bg-amber-500" />
          <StatCard title="Lab Results" value="Ready" subtitle="Lipid Profile available" icon={Activity} color="bg-emerald-500" />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
          
          {/* LEFT COLUMN: Dual Navigation List (5 cols) */}
          <div className="xl:col-span-5 space-y-6">
            
            {/* View Switcher */}
            <div className="bg-white p-2 rounded-[2rem] border border-slate-200 shadow-sm">
              <div className="flex bg-slate-100 p-1 rounded-[1.5rem]">
                <button 
                  onClick={() => setViewMode('appointments')}
                  className={`flex-1 py-3 rounded-2xl text-sm font-bold transition-all flex items-center justify-center gap-2 ${viewMode === 'appointments' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                >
                  <Clock size={16}/> Upcoming
                </button>
                <button 
                  onClick={() => setViewMode('history')}
                  className={`flex-1 py-3 rounded-2xl text-sm font-bold transition-all flex items-center justify-center gap-2 ${viewMode === 'history' ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                >
                  <FileText size={16}/> Medical History
                </button>
              </div>
            </div>

            {/* Dynamic List */}
            <div className="bg-white rounded-[2rem] border border-slate-200 shadow-sm overflow-hidden flex flex-col min-h-[500px]">
              
              <div className="flex-1 overflow-y-auto custom-scrollbar p-3 space-y-2">
                <AnimatePresence mode="wait">
                  
                  {/* APPOINTMENTS LIST */}
                  {viewMode === 'appointments' && (
                    <motion.div key="apt-list" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-2">
                      {UPCOMING_APPOINTMENTS.map(apt => {
                        const isActive = activeAptId === apt.id;
                        return (
                          <button
                            key={apt.id} onClick={() => setActiveAptId(apt.id)}
                            className={`w-full text-left p-4 rounded-2xl transition-all flex items-start justify-between border-2 group ${
                              isActive ? 'bg-indigo-50/50 border-indigo-600 shadow-sm ring-2 ring-indigo-50' : 'bg-white border-slate-100 hover:border-indigo-200 hover:bg-slate-50'
                            }`}
                          >
                            <div className="flex items-start gap-4">
                              <div className={`p-3 rounded-xl shrink-0 transition-colors ${isActive ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-500'}`}>
                                <Calendar size={20}/>
                              </div>
                              <div>
                                <h3 className={`font-black text-sm mb-0.5 ${isActive ? 'text-indigo-900' : 'text-slate-900'}`}>{apt.date}</h3>
                                <p className={`text-xs font-bold ${isActive ? 'text-indigo-600' : 'text-slate-600'} mb-1`}>{apt.time}</p>
                                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">{apt.doctor} • {apt.department}</p>
                              </div>
                            </div>
                            <div className="text-right shrink-0 pl-2">
                              <span className={`inline-block mb-2 px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-wider border ${
                                apt.type === 'Teleconsultation' ? 'bg-blue-50 text-blue-600 border-blue-200' : 'bg-emerald-50 text-emerald-600 border-emerald-200'
                              }`}>
                                {apt.type}
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </motion.div>
                  )}

                  {/* HISTORY LIST */}
                  {viewMode === 'history' && (
                    <motion.div key="history-list" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-2">
                      {MEDICAL_HISTORY.map(visit => {
                        const isActive = activeVisitId === visit.id;
                        return (
                          <button
                            key={visit.id} onClick={() => setActiveVisitId(visit.id)}
                            className={`w-full text-left p-4 rounded-2xl transition-all flex items-start justify-between border-2 group ${
                              isActive ? 'bg-emerald-50/50 border-emerald-600 shadow-sm ring-2 ring-emerald-50' : 'bg-white border-slate-100 hover:border-emerald-200 hover:bg-slate-50'
                            }`}
                          >
                            <div className="flex items-start gap-4">
                              <div className={`p-3 rounded-xl shrink-0 transition-colors ${isActive ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-500'}`}>
                                <Stethoscope size={20}/>
                              </div>
                              <div>
                                <h3 className={`font-black text-sm mb-0.5 ${isActive ? 'text-emerald-900' : 'text-slate-900'}`}>{visit.diagnosis}</h3>
                                <p className={`text-xs font-bold ${isActive ? 'text-emerald-700' : 'text-slate-600'} mb-1`}>{visit.doctor}</p>
                                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">{visit.date}</p>
                              </div>
                            </div>
                            <div className="text-right shrink-0 pl-2">
                              <span className="inline-block mb-2 px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-wider border bg-slate-50 text-slate-500 border-slate-200">
                                {visit.documents.length} Files
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </motion.div>
                  )}

                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Detail Workspace (7 cols) */}
          <div className="xl:col-span-7">
            <AnimatePresence mode="wait">
              
              {/* APPOINTMENT DETAILS */}
              {viewMode === 'appointments' && activeApt && (
                <motion.div
                  key={`apt-${activeApt.id}`}
                  initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                  className="bg-white rounded-[2.5rem] border border-slate-200 shadow-xl overflow-hidden flex flex-col sticky top-8 min-h-[600px]"
                >
                  <div className="p-8 bg-slate-900 text-white relative overflow-hidden">
                    <div className="relative z-10">
                      <div className="flex justify-between items-start mb-4">
                        <span className={`px-3 py-1 border rounded-lg text-[10px] font-black uppercase tracking-widest ${
                          activeApt.type === 'Teleconsultation' ? 'bg-blue-500/20 text-blue-300 border-blue-500/30' : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                        }`}>
                          {activeApt.type.toUpperCase()}
                        </span>
                        <span className="flex items-center gap-1 text-xs font-bold text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded-md border border-emerald-400/20">
                          <CheckCircle2 size={14}/> {activeApt.status}
                        </span>
                      </div>
                      
                      <h2 className="text-4xl font-black mb-2">{activeApt.time}</h2>
                      <p className="text-xl font-bold text-indigo-200 mb-4">{activeApt.date}</p>
                      
                      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-4 text-sm font-medium text-slate-300 border-t border-white/10 pt-4">
                         <span className="flex items-center gap-1.5"><Stethoscope size={16} className="text-slate-400"/> {activeApt.doctor}</span>
                         <span className="flex items-center gap-1.5"><Activity size={16} className="text-slate-400"/> {activeApt.department}</span>
                      </div>
                    </div>
                    {activeApt.type === 'Teleconsultation' ? (
                      <Video size={160} className="absolute -bottom-10 -right-10 text-white/5 rotate-12" />
                    ) : (
                      <MapPin size={160} className="absolute -bottom-10 -right-10 text-white/5 rotate-12" />
                    )}
                  </div>

                  <div className="p-8 bg-slate-50/50 flex-1 flex flex-col">
                    
                    <div className="bg-amber-50 border border-amber-200 p-5 rounded-3xl flex items-start gap-4 mb-8 shadow-sm">
                       <div className="p-2 bg-amber-100 text-amber-600 rounded-xl shrink-0 mt-0.5">
                         <AlertCircle size={20} />
                       </div>
                       <div>
                         <p className="text-xs font-black text-amber-800 uppercase tracking-widest mb-1">Pre-Appointment Instructions</p>
                         <p className="text-sm text-amber-900 leading-relaxed font-medium">{activeApt.notes}</p>
                       </div>
                    </div>

                    {activeApt.type === 'In-Person' && (
                      <div className="bg-white border border-slate-200 p-5 rounded-3xl mb-8 shadow-sm">
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Clinic Location</p>
                        <p className="font-bold text-slate-800">{activeApt.location}</p>
                        <button className="mt-3 text-xs font-bold text-indigo-600 flex items-center gap-1 hover:underline">
                          <MapPin size={14}/> Get Directions
                        </button>
                      </div>
                    )}

                    <div className="mt-auto grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <button className="py-4 bg-white border border-slate-200 text-slate-700 rounded-2xl font-black text-sm shadow-sm hover:bg-slate-50 transition-all">
                        Reschedule / Cancel
                      </button>
                      
                      {activeApt.type === 'Teleconsultation' ? (
                        <button className="py-4 bg-indigo-600 text-white rounded-2xl font-black text-sm shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all flex items-center justify-center gap-2">
                          <Video size={18}/> Join Video Call
                        </button>
                      ) : (
                        <button className="py-4 bg-emerald-600 text-white rounded-2xl font-black text-sm shadow-lg shadow-emerald-200 hover:bg-emerald-700 transition-all flex items-center justify-center gap-2">
                          <ShieldCheck size={18}/> Check-In Online
                        </button>
                      )}
                    </div>

                  </div>
                </motion.div>
              )}

              {/* MEDICAL HISTORY DETAILS */}
              {viewMode === 'history' && activeVisit && (
                <motion.div
                  key={`hist-${activeVisit.id}`}
                  initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                  className="bg-white rounded-[2.5rem] border border-slate-200 shadow-xl overflow-hidden flex flex-col sticky top-8 min-h-[600px]"
                >
                  <div className="p-8 bg-emerald-900 text-white relative overflow-hidden">
                    <div className="relative z-10 flex justify-between items-start">
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <span className="px-3 py-1 bg-white/10 border border-white/20 rounded-lg text-[10px] font-black uppercase tracking-widest text-emerald-100">
                            CLINICAL VISIT
                          </span>
                          <span className="text-sm font-mono text-emerald-300/70">{activeVisit.id}</span>
                        </div>
                        <h2 className="text-3xl font-black mb-1">{activeVisit.diagnosis}</h2>
                        <p className="text-emerald-200/80 text-sm font-medium flex items-center gap-2 mt-2">
                          <Clock size={14}/> {activeVisit.date}
                        </p>
                      </div>
                    </div>
                    <FileText size={160} className="absolute -bottom-10 -right-10 text-white/5 rotate-12" />
                  </div>

                  <div className="p-8 bg-slate-50/50 flex-1 flex flex-col">
                    
                    <div className="bg-white border border-slate-200 p-6 rounded-3xl shadow-sm mb-6">
                      <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-3">Consulting Physician</h3>
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center border border-emerald-100">
                          <Stethoscope size={24} />
                        </div>
                        <div>
                          <p className="font-bold text-slate-900 text-lg">{activeVisit.doctor}</p>
                          <p className="text-sm text-slate-500">{activeVisit.department}</p>
                        </div>
                      </div>
                    </div>

                    <div className="mb-8">
                      <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-3">Doctor's Summary</h3>
                      <p className="text-sm text-slate-700 leading-relaxed font-medium bg-slate-100/50 p-5 rounded-2xl border border-slate-200">
                        {activeVisit.summary}
                      </p>
                    </div>

                    <div>
                      <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-3">Available Documents</h3>
                      <div className="space-y-3">
                        {activeVisit.documents.map((doc, idx) => (
                          <div key={idx} className="flex items-center justify-between p-4 bg-white border border-slate-200 rounded-2xl hover:border-indigo-300 transition-colors group cursor-pointer">
                            <div className="flex items-center gap-3">
                              <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
                                <doc.icon size={18}/>
                              </div>
                              <div>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{doc.type}</p>
                                <p className="font-bold text-slate-800 text-sm group-hover:text-indigo-700 transition-colors">{doc.name}</p>
                              </div>
                            </div>
                            <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-colors">
                              <Download size={18}/>
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>
                </motion.div>
              )}

            </AnimatePresence>
          </div>

        </div>
      </div>
    </div>
  );
};

export default PatientDashboard;