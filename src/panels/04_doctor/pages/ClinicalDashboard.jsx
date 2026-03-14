import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, Calendar, FileText, Activity, 
  Clock, CheckCircle2, AlertCircle, 
  Search, Plus, Stethoscope, ChevronRight,
  ClipboardList, ArrowUpRight, Thermometer
} from 'lucide-react';

// --- Mock Data ---
const DOCTOR_INFO = {
  name: "Dr. Sarah Jenkins",
  specialty: "Cardiology",
  date: "Thursday, March 12, 2026"
};

const KPI_STATS = [
  { title: "Today's Appointments", value: "14", subtitle: "4 remaining", icon: Calendar, color: "bg-blue-500" },
  { title: "Assigned Inpatients", value: "8", subtitle: "2 critical", icon: Users, color: "bg-indigo-500" },
  { title: "Pending Reports", value: "5", subtitle: "Requires review", icon: FileText, color: "bg-amber-500" },
  { title: "Urgent Consults", value: "1", subtitle: "ER Referral", icon: AlertCircle, color: "bg-rose-500" },
];

const TODAY_APPOINTMENTS = [
  { id: 'apt1', time: '09:00 AM', patient: 'Rajesh Kumar', type: 'Follow-up', status: 'Completed', notes: 'Post-op checkup' },
  { id: 'apt2', time: '10:30 AM', patient: 'Smriti Irani', type: 'Consultation', status: 'In Progress', notes: 'New symptom report' },
  { id: 'apt3', time: '11:15 AM', patient: 'Amit Patel', type: 'Routine', status: 'Waiting', notes: 'BP medication refill' },
  { id: 'apt4', time: '02:00 PM', patient: 'Neha Sharma', type: 'Test Review', status: 'Scheduled', notes: 'Review ECG results' },
  { id: 'apt5', time: '03:30 PM', patient: 'Vikram Singh', type: 'Consultation', status: 'Scheduled', notes: 'Referred by ER' },
];

const ASSIGNED_PATIENTS = [
  { id: 'PT-8492', name: 'John Doe', age: 58, ward: 'ICU', bed: 'ICU-04', diagnosis: 'Acute Myocardial Infarction', status: 'Critical', trend: 'down' },
  { id: 'PT-8495', name: 'Emily Chen', age: 42, ward: 'Cardiology', bed: 'CW-12', diagnosis: 'Arrhythmia', status: 'Stable', trend: 'up' },
  { id: 'PT-8501', name: 'Michael Brown', age: 65, ward: 'Cardiology', bed: 'CW-15', diagnosis: 'Heart Failure', status: 'Observation', trend: 'flat' },
  { id: 'PT-8510', name: 'Sarah Connor', age: 50, ward: 'General', bed: 'GW-22', diagnosis: 'Hypertension', status: 'Discharge Ready', trend: 'up' },
];

const PENDING_REPORTS = [
  { id: 'REP-101', patient: 'Amit Patel', type: 'Echocardiogram', urgency: 'Routine', submitted: '2 hours ago' },
  { id: 'REP-102', patient: 'John Doe', type: 'Comprehensive Metabolic Panel', urgency: 'Urgent', submitted: '30 mins ago' },
  { id: 'REP-103', patient: 'Michael Brown', type: 'Chest X-Ray', urgency: 'Routine', submitted: '4 hours ago' },
];

// --- Sub-Components ---

const StatCard = ({ title, value, subtitle, icon: Icon, color, index }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }}
    className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-start gap-4 transition-all hover:shadow-md"
  >
    <div className={`p-3 rounded-xl ${color} bg-opacity-10 shrink-0`}>
      <Icon size={22} className={color.replace('bg-', 'text-')} />
    </div>
    <div>
      <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider mb-1">{title}</p>
      <h3 className="text-2xl font-bold text-slate-900">{value}</h3>
      <p className="text-xs text-slate-400 mt-1 font-medium">{subtitle}</p>
    </div>
  </motion.div>
);

const StatusBadge = ({ status }) => {
  const config = {
    'Completed': 'bg-emerald-50 text-emerald-700 border-emerald-200',
    'In Progress': 'bg-indigo-50 text-indigo-700 border-indigo-200 animate-pulse',
    'Waiting': 'bg-amber-50 text-amber-700 border-amber-200',
    'Scheduled': 'bg-slate-50 text-slate-600 border-slate-200',
    'Critical': 'bg-rose-50 text-rose-700 border-rose-200',
    'Stable': 'bg-blue-50 text-blue-700 border-blue-200',
    'Observation': 'bg-purple-50 text-purple-700 border-purple-200',
    'Discharge Ready': 'bg-emerald-50 text-emerald-700 border-emerald-200',
  };
  return (
    <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wide border w-max ${config[status]}`}>
      {status}
    </span>
  );
};

// --- Main Dashboard Component ---

const ClinicalDashboard = () => {
  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Good Morning, {DOCTOR_INFO.name}</h1>
          <p className="text-slate-500 text-sm mt-1">{DOCTOR_INFO.date} • {DOCTOR_INFO.specialty} Department</p>
        </div>
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input 
              type="text" 
              placeholder="Search patients, IDs..." 
              className="w-full pl-9 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all text-sm shadow-sm"
            />
          </div>
          <button className="px-5 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-medium hover:bg-indigo-700 transition-colors shadow-md shadow-indigo-200 flex items-center gap-2 shrink-0">
            <Plus size={18} /> Quick Rx
          </button>
        </div>
      </div>

      {/* KPI STATS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {KPI_STATS.map((stat, idx) => (
          <StatCard key={idx} {...stat} index={idx} />
        ))}
      </div>

      {/* MAIN LAYOUT GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* LEFT COLUMN: Appointments & Reports */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          
          {/* Today's Appointments */}
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4 }} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col flex-1">
            <div className="p-5 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Calendar size={18} className="text-indigo-500" /> Today's Appointments
              </h2>
              <button className="text-sm font-medium text-indigo-600 hover:text-indigo-800 transition-colors flex items-center gap-1">
                Full Schedule <ChevronRight size={16}/>
              </button>
            </div>
            
            <div className="divide-y divide-slate-100 flex-1 overflow-y-auto max-h-[400px]">
              {TODAY_APPOINTMENTS.map((apt, idx) => (
                <div key={apt.id} className="p-4 hover:bg-slate-50 transition-colors flex flex-col sm:flex-row sm:items-center gap-4 group">
                  <div className="w-20 shrink-0 text-center">
                    <p className="text-sm font-bold text-slate-800">{apt.time.split(' ')[0]}</p>
                    <p className="text-[10px] font-bold text-slate-500 uppercase">{apt.time.split(' ')[1]}</p>
                  </div>
                  
                  <div className="w-1.5 h-12 rounded-full bg-slate-100 hidden sm:block group-hover:bg-indigo-100 transition-colors"></div>
                  
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-bold text-slate-900">{apt.patient}</h4>
                      <StatusBadge status={apt.status} />
                    </div>
                    <div className="flex items-center gap-3 text-xs text-slate-500 font-medium">
                      <span className="flex items-center gap-1 bg-slate-100 px-2 py-0.5 rounded text-slate-600"><Stethoscope size={12}/> {apt.type}</span>
                      <span>{apt.notes}</span>
                    </div>
                  </div>
                  
                  <div className="sm:pl-4">
                    <button className="w-full sm:w-auto px-4 py-2 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 rounded-lg text-xs font-bold transition-colors">
                      {apt.status === 'Completed' ? 'View Notes' : 'Start Consult'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Pending Reports */}
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.5 }} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-5 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <ClipboardList size={18} className="text-amber-500" /> Pending Reports
              </h2>
            </div>
            
            <div className="p-2 space-y-1">
              {PENDING_REPORTS.map((report) => (
                <div key={report.id} className="p-3 hover:bg-slate-50 rounded-xl transition-colors flex items-center justify-between border border-transparent hover:border-slate-100">
                  <div className="flex items-start gap-3">
                    <div className={`mt-0.5 p-2 rounded-lg ${report.urgency === 'Urgent' ? 'bg-rose-100 text-rose-600' : 'bg-slate-100 text-slate-500'}`}>
                      {report.urgency === 'Urgent' ? <AlertCircle size={16}/> : <FileText size={16}/>}
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-slate-900">{report.type}</h4>
                      <p className="text-xs text-slate-500 font-medium mt-0.5">{report.patient} • Submitted {report.submitted}</p>
                    </div>
                  </div>
                  <button className="px-3 py-1.5 border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700 text-slate-600 rounded-lg text-xs font-bold transition-colors">
                    Review
                  </button>
                </div>
              ))}
            </div>
          </motion.div>

        </div>

        {/* RIGHT COLUMN: Assigned Patients (Inpatients) */}
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 }} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col h-[800px] lg:h-auto">
          <div className="p-5 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Activity size={18} className="text-emerald-500" /> Assigned Inpatients
            </h2>
            <button className="p-1 hover:bg-slate-200 rounded text-slate-500 transition-colors tooltip" title="Filter Ward">
              <Search size={16}/>
            </button>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50/30">
            {ASSIGNED_PATIENTS.map((pt) => (
              <div key={pt.id} className="bg-white border border-slate-200 p-4 rounded-xl shadow-sm hover:border-indigo-300 transition-colors cursor-pointer group">
                
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 font-bold text-sm">
                      {pt.name.split(' ').map(n=>n[0]).join('')}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm group-hover:text-indigo-700 transition-colors">{pt.name}</h4>
                      <p className="text-xs text-slate-500 font-medium mt-0.5">{pt.age} yrs • {pt.id}</p>
                    </div>
                  </div>
                  <StatusBadge status={pt.status} />
                </div>

                <div className="bg-slate-50 rounded-lg p-3 border border-slate-100 mb-3">
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1 flex items-center gap-1">
                    <Thermometer size={12}/> Primary Diagnosis
                  </p>
                  <p className="text-sm font-semibold text-slate-800">{pt.diagnosis}</p>
                </div>

                <div className="flex items-center justify-between text-xs font-medium text-slate-500">
                  <span className="flex items-center gap-1.5 bg-white border border-slate-200 px-2.5 py-1 rounded-md">
                    Ward: <span className="text-slate-800 font-bold">{pt.ward}</span>
                  </span>
                  <span className="flex items-center gap-1.5 bg-white border border-slate-200 px-2.5 py-1 rounded-md">
                    Bed: <span className="text-slate-800 font-bold">{pt.bed}</span>
                  </span>
                </div>

              </div>
            ))}
          </div>
          
          <div className="p-4 border-t border-slate-100 bg-white">
            <button className="w-full py-2.5 bg-slate-50 border border-slate-200 hover:bg-slate-100 text-slate-700 rounded-xl text-sm font-bold transition-colors flex items-center justify-center gap-2">
              View All Patients <ArrowUpRight size={16}/>
            </button>
          </div>
        </motion.div>

      </div>
    </div>
  );
};

export default ClinicalDashboard;