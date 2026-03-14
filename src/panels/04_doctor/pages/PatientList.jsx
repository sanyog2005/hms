import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, Filter, Activity, Clock, FileText, 
  Pill, Thermometer, Droplet, HeartPulse, 
  User, ChevronRight, Stethoscope, AlertCircle,
  FilePlus, ArrowUpRight
} from 'lucide-react';

// --- Mock Data ---
const PATIENTS = [
  {
    id: 'PT-8492',
    name: 'John Doe',
    age: 58,
    gender: 'Male',
    bloodGroup: 'O+',
    status: 'Inpatient',
    location: 'ICU-04',
    diagnosis: 'Acute Myocardial Infarction',
    admissionDate: 'Mar 10, 2026',
    vitals: { bp: '135/85', hr: '88 bpm', temp: '98.6°F', spo2: '96%' },
    medications: [
      { name: 'Aspirin', dosage: '81mg', frequency: 'Once daily', route: 'Oral' },
      { name: 'Atorvastatin', dosage: '40mg', frequency: 'Once daily (Evening)', route: 'Oral' },
      { name: 'Metoprolol', dosage: '25mg', frequency: 'Twice daily', route: 'Oral' }
    ],
    history: [
      { id: 'h1', date: 'Mar 11, 2026', time: '10:30 AM', type: 'Lab Result', title: 'Cardiac Enzymes Panel', doctor: 'Dr. Sarah Jenkins', notes: 'Troponin levels elevated but trending downwards. Continue current protocol.' },
      { id: 'h2', date: 'Mar 10, 2026', time: '08:45 PM', type: 'Procedure', title: 'Emergency Angioplasty', doctor: 'Dr. Marcus Webb', notes: 'Successful stent placement in LAD. No immediate complications.' },
      { id: 'h3', date: 'Mar 10, 2026', time: '06:15 PM', type: 'Admission', title: 'ER Admission', doctor: 'Dr. Ali', notes: 'Patient presented with severe chest pain radiating to left arm. ECG confirmed STEMI.' },
      { id: 'h4', date: 'Nov 14, 2025', time: '09:00 AM', type: 'Consultation', title: 'Routine Cardiology Follow-up', doctor: 'Dr. Sarah Jenkins', notes: 'Mild hypertension noted. Advised dietary changes and increased physical activity.' }
    ]
  },
  {
    id: 'PT-8495',
    name: 'Emily Chen',
    age: 42,
    gender: 'Female',
    bloodGroup: 'A-',
    status: 'Inpatient',
    location: 'Ward C-12',
    diagnosis: 'Arrhythmia / Palpitations',
    admissionDate: 'Mar 11, 2026',
    vitals: { bp: '118/76', hr: '112 bpm', temp: '99.1°F', spo2: '98%' },
    medications: [
      { name: 'Amiodarone', dosage: '200mg', frequency: 'Twice daily', route: 'Oral' }
    ],
    history: [
      { id: 'h5', date: 'Mar 12, 2026', time: '08:00 AM', type: 'Observation', title: 'Morning Rounds', doctor: 'Dr. Sarah Jenkins', notes: 'Patient reports feeling better, fewer palpitations. Holter monitor data looks stable.' },
      { id: 'h6', date: 'Mar 11, 2026', time: '02:30 PM', type: 'Admission', title: 'Direct Admission from Clinic', doctor: 'Dr. Sarah Jenkins', notes: 'Admitted for 24hr Holter monitoring and medication adjustment due to persistent tachycardia.' }
    ]
  },
  {
    id: 'PT-8510',
    name: 'Michael Brown',
    age: 65,
    gender: 'Male',
    bloodGroup: 'B+',
    status: 'Outpatient',
    location: 'Home',
    diagnosis: 'Chronic Heart Failure',
    admissionDate: 'N/A',
    vitals: { bp: '142/90', hr: '72 bpm', temp: '98.2°F', spo2: '95%' },
    medications: [
      { name: 'Furosemide', dosage: '40mg', frequency: 'Once daily (Morning)', route: 'Oral' },
      { name: 'Lisinopril', dosage: '10mg', frequency: 'Once daily', route: 'Oral' }
    ],
    history: [
      { id: 'h7', date: 'Feb 20, 2026', time: '11:00 AM', type: 'Consultation', title: 'Monthly Checkup', doctor: 'Dr. Sarah Jenkins', notes: 'Weight stable. Edema in lower extremities reduced. Continue current diuretic dosage.' },
      { id: 'h8', date: 'Jan 15, 2026', time: '10:15 AM', type: 'Lab Result', title: 'Echocardiogram', doctor: 'Tech. Roberts', notes: 'LVEF at 40%. Slight improvement from previous scan.' }
    ]
  }
];

const STATUS_FILTERS = ['All Patients', 'Inpatient', 'Outpatient'];

// --- Sub-Components ---

const VitalWidget = ({ label, value, icon: Icon, colorClass }) => (
  <div className="bg-slate-50 border border-slate-100 p-3 rounded-xl flex items-center gap-3">
    <div className={`p-2 rounded-lg ${colorClass} bg-opacity-10 shrink-0`}>
      <Icon size={18} className={colorClass.replace('bg-', 'text-')} />
    </div>
    <div>
      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{label}</p>
      <p className="text-sm font-bold text-slate-800">{value}</p>
    </div>
  </div>
);

const HistoryTimelineItem = ({ event, isLast }) => {
  const getIconConfig = (type) => {
    switch(type) {
      case 'Lab Result': return { icon: Activity, color: 'bg-purple-100 text-purple-600', border: 'border-purple-200' };
      case 'Procedure': return { icon: Stethoscope, color: 'bg-rose-100 text-rose-600', border: 'border-rose-200' };
      case 'Admission': return { icon: AlertCircle, color: 'bg-amber-100 text-amber-600', border: 'border-amber-200' };
      default: return { icon: FileText, color: 'bg-indigo-100 text-indigo-600', border: 'border-indigo-200' };
    }
  };

  const { icon: Icon, color, border } = getIconConfig(event.type);

  return (
    <div className="relative pl-6 pb-6">
      {/* Timeline Line */}
      {!isLast && <div className="absolute left-[11px] top-6 bottom-0 w-0.5 bg-slate-100"></div>}
      
      {/* Timeline Dot/Icon */}
      <div className={`absolute left-0 top-1 w-6 h-6 rounded-full flex items-center justify-center border-2 border-white shadow-sm z-10 ${color}`}>
        <Icon size={10} />
      </div>

      {/* Content Card */}
      <div className={`bg-white border rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow ${border}`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
          <h4 className="font-bold text-slate-800 text-sm">{event.title}</h4>
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <span className="flex items-center gap-1"><Clock size={12}/> {event.date} • {event.time}</span>
          </div>
        </div>
        
        <p className="text-sm text-slate-600 mb-3">{event.notes}</p>
        
        <div className="flex items-center justify-between pt-3 border-t border-slate-50">
          <span className="text-xs font-semibold text-slate-500 bg-slate-50 px-2.5 py-1 rounded-md">
            {event.type}
          </span>
          <span className="text-xs text-slate-500 flex items-center gap-1.5">
            <User size={12}/> {event.doctor}
          </span>
        </div>
      </div>
    </div>
  );
};

// --- Main Dashboard Component ---

const PatientList = () => {
  const [activePtId, setActivePtId] = useState(PATIENTS[0].id);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All Patients');
  const [activeTab, setActiveTab] = useState('history'); // 'history' | 'medications'

  const activePatient = PATIENTS.find(p => p.id === activePtId);

  // Filter Logic
  const filteredPatients = useMemo(() => {
    return PATIENTS.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            p.id.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === 'All Patients' || p.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [searchQuery, statusFilter]);

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">My Patients</h1>
          <p className="text-slate-500 text-sm mt-1">Manage your assigned patients, view clinical histories, and monitor vitals.</p>
        </div>
        <button className="px-5 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-medium hover:bg-indigo-700 transition-colors shadow-md shadow-indigo-200 flex items-center gap-2">
          <FilePlus size={18} /> Add Clinical Note
        </button>
      </div>

      {/* MASTER-DETAIL LAYOUT */}
      <div className="flex flex-col lg:flex-row gap-6">
        
        {/* LEFT PANEL: Patient Roster */}
        <div className="w-full lg:w-96 flex-shrink-0 flex flex-col gap-4">
          
          {/* Search & Filter Toolbar */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input 
                type="text" 
                placeholder="Search by name or ID..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all text-sm" 
              />
            </div>
            
            <div className="flex gap-2 bg-slate-100 p-1 rounded-lg">
              {STATUS_FILTERS.map(status => (
                <button
                  key={status}
                  onClick={() => setStatusFilter(status)}
                  className={`flex-1 py-1.5 text-xs font-bold rounded-md transition-all ${
                    statusFilter === status ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                  }`}
                >
                  {status.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>

          {/* Roster List */}
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm flex-1 flex flex-col min-h-[500px]">
            <div className="px-4 py-3 border-b border-slate-100 bg-slate-50 flex justify-between items-center">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Assigned Roster</span>
              <span className="bg-indigo-100 text-indigo-700 py-0.5 px-2 rounded-full text-[10px] font-bold">{filteredPatients.length}</span>
            </div>
            
            <div className="flex-1 overflow-y-auto custom-scrollbar p-2 space-y-1">
              {filteredPatients.map(pt => {
                const isActive = activePtId === pt.id;
                const initials = pt.name.split(' ').map(n => n[0]).join('');
                
                return (
                  <button
                    key={pt.id}
                    onClick={() => setActivePtId(pt.id)}
                    className={`w-full text-left p-3 rounded-xl transition-all flex items-start gap-3 group ${
                      isActive ? 'bg-indigo-50 border border-indigo-100 shadow-sm' : 'hover:bg-slate-50 border border-transparent'
                    }`}
                  >
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0 shadow-sm ${isActive ? 'bg-indigo-600' : 'bg-slate-300 group-hover:bg-indigo-400 transition-colors'}`}>
                      {initials}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start mb-0.5">
                        <h3 className={`font-bold text-sm truncate ${isActive ? 'text-indigo-900' : 'text-slate-800'}`}>{pt.name}</h3>
                        <span className={`text-[9px] font-bold uppercase px-1.5 py-0.5 rounded border ${pt.status === 'Inpatient' ? 'bg-emerald-50 text-emerald-600 border-emerald-200' : 'bg-blue-50 text-blue-600 border-blue-200'}`}>
                          {pt.status}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 truncate mb-1">{pt.id} • {pt.age}y • {pt.gender}</p>
                      <p className="text-xs font-medium text-slate-600 truncate flex items-center gap-1">
                        <Activity size={10} className={isActive ? 'text-indigo-500' : 'text-slate-400'}/> {pt.diagnosis}
                      </p>
                    </div>
                  </button>
                );
              })}
              
              {filteredPatients.length === 0 && (
                <div className="p-8 text-center text-slate-500 text-sm">
                  No patients found matching criteria.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* RIGHT PANEL: Patient Details & History */}
        <div className="flex-1 bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col min-h-[700px] overflow-hidden">
          <AnimatePresence mode="wait">
            {activePatient && (
              <motion.div
                key={activePtId}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col h-full"
              >
                
                {/* Profile Header */}
                <div className="p-6 sm:p-8 border-b border-slate-100 bg-slate-50/50">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6">
                    
                    <div className="flex items-start gap-5">
                      <div className="w-20 h-20 rounded-2xl flex items-center justify-center text-indigo-600 bg-indigo-100 text-2xl font-bold shadow-sm shrink-0">
                         {activePatient.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div className="pt-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h2 className="text-2xl font-bold text-slate-900">{activePatient.name}</h2>
                          <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide border ${activePatient.status === 'Inpatient' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-blue-50 text-blue-700 border-blue-200'}`}>
                            {activePatient.status} • {activePatient.location}
                          </span>
                        </div>
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-600 font-medium">
                          <span className="flex items-center gap-1.5"><User size={14} className="text-slate-400"/> {activePatient.id}</span>
                          <span className="flex items-center gap-1.5"><Clock size={14} className="text-slate-400"/> {activePatient.age} yrs, {activePatient.gender}</span>
                          <span className="flex items-center gap-1.5 text-rose-600 bg-rose-50 px-2 py-0.5 rounded border border-rose-100"><Droplet size={14} fill="currentColor"/> {activePatient.bloodGroup}</span>
                        </div>
                        <div className="mt-3 text-sm font-semibold text-slate-700 flex items-center gap-2">
                          Primary Dx: <span className="bg-white border border-slate-200 px-3 py-1 rounded-lg text-indigo-700 shadow-sm">{activePatient.diagnosis}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex sm:flex-col gap-2 shrink-0">
                       <button className="flex-1 px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg text-sm font-bold hover:bg-slate-50 transition-colors shadow-sm flex items-center justify-center gap-2">
                        View Demographics
                      </button>
                    </div>

                  </div>

                  {/* Vitals Strip */}
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-8 pt-6 border-t border-slate-200/60">
                    <VitalWidget label="Blood Pressure" value={activePatient.vitals.bp} icon={HeartPulse} colorClass="bg-rose-500" />
                    <VitalWidget label="Heart Rate" value={activePatient.vitals.hr} icon={Activity} colorClass="bg-amber-500" />
                    <VitalWidget label="Temperature" value={activePatient.vitals.temp} icon={Thermometer} colorClass="bg-orange-500" />
                    <VitalWidget label="SpO2 (Oxygen)" value={activePatient.vitals.spo2} icon={Droplet} colorClass="bg-blue-500" />
                  </div>
                </div>

                {/* Sub-Navigation Tabs */}
                <div className="flex border-b border-slate-100 bg-white px-6">
                  <button 
                    onClick={() => setActiveTab('history')}
                    className={`py-4 px-6 text-sm font-bold transition-colors border-b-2 ${activeTab === 'history' ? 'border-indigo-600 text-indigo-700' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
                  >
                    Clinical History
                  </button>
                  <button 
                    onClick={() => setActiveTab('medications')}
                    className={`py-4 px-6 text-sm font-bold transition-colors border-b-2 flex items-center gap-2 ${activeTab === 'medications' ? 'border-indigo-600 text-indigo-700' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
                  >
                    Active Medications
                    <span className="bg-slate-100 text-slate-600 py-0.5 px-2 rounded-full text-[10px]">{activePatient.medications.length}</span>
                  </button>
                </div>

                {/* Dynamic Content Area */}
                <div className="flex-1 overflow-y-auto p-6 bg-slate-50/30">
                  <AnimatePresence mode="wait">
                    
                    {/* Clinical History View */}
                    {activeTab === 'history' && (
                      <motion.div key="history" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }}>
                        <div className="flex justify-between items-center mb-6">
                          <h3 className="font-bold text-slate-800 text-lg">Timeline of Care</h3>
                          <button className="text-sm font-medium text-indigo-600 hover:text-indigo-800 transition-colors flex items-center gap-1">
                            Filter Events <Filter size={14}/>
                          </button>
                        </div>
                        <div className="pl-2">
                          {activePatient.history.map((event, index) => (
                            <HistoryTimelineItem 
                              key={event.id} 
                              event={event} 
                              isLast={index === activePatient.history.length - 1} 
                            />
                          ))}
                        </div>
                      </motion.div>
                    )}

                    {/* Medications View */}
                    {activeTab === 'medications' && (
                      <motion.div key="medications" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }}>
                        <div className="flex justify-between items-center mb-6">
                          <h3 className="font-bold text-slate-800 text-lg">Current Prescriptions</h3>
                          <button className="px-4 py-2 bg-white border border-slate-200 text-indigo-600 rounded-lg text-sm font-bold hover:bg-indigo-50 transition-colors shadow-sm flex items-center gap-2">
                            <Pill size={16} /> New Prescription
                          </button>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {activePatient.medications.map((med, idx) => (
                            <div key={idx} className="bg-white border border-slate-200 p-5 rounded-xl shadow-sm hover:border-indigo-300 transition-colors flex items-start gap-4">
                              <div className="p-3 bg-indigo-50 text-indigo-600 rounded-lg shrink-0">
                                <Pill size={20} />
                              </div>
                              <div className="flex-1">
                                <h4 className="font-bold text-slate-900 mb-1">{med.name}</h4>
                                <div className="grid grid-cols-2 gap-y-2 mt-3 text-sm">
                                  <div>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase">Dosage</p>
                                    <p className="font-semibold text-slate-700">{med.dosage}</p>
                                  </div>
                                  <div>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase">Route</p>
                                    <p className="font-semibold text-slate-700">{med.route}</p>
                                  </div>
                                  <div className="col-span-2">
                                    <p className="text-[10px] font-bold text-slate-400 uppercase">Frequency</p>
                                    <p className="font-semibold text-slate-700">{med.frequency}</p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}

                  </AnimatePresence>
                </div>

              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
};

export default PatientList;