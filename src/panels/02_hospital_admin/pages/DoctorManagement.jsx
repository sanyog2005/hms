import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Stethoscope, Calendar, Clock, Search, Filter, 
  UserPlus, MoreVertical, Edit, Mail, Phone, 
  CheckCircle2, AlertCircle, XCircle, Activity, Star
} from 'lucide-react';

// --- Mock Data ---
const DOCTORS = [
  {
    id: 'doc_1',
    name: 'Dr. Sarah Jenkins',
    specialization: 'Cardiology',
    experience: '15 Years',
    rating: 4.9,
    status: 'Available',
    phone: '+1 (555) 123-4567',
    email: 's.jenkins@hospital.com',
    color: 'bg-rose-500',
    schedule: {
      Mon: { shift: '09:00 AM - 05:00 PM', type: 'OPD' },
      Tue: { shift: '09:00 AM - 02:00 PM', type: 'Surgery' },
      Wed: { shift: '09:00 AM - 05:00 PM', type: 'OPD' },
      Thu: { shift: 'Off', type: 'Leave' },
      Fri: { shift: '12:00 PM - 08:00 PM', type: 'OPD' },
      Sat: { shift: 'On Call', type: 'Emergency' },
      Sun: { shift: 'Off', type: 'Leave' }
    }
  },
  {
    id: 'doc_2',
    name: 'Dr. Marcus Webb',
    specialization: 'Orthopedics',
    experience: '12 Years',
    rating: 4.7,
    status: 'In Consultation',
    phone: '+1 (555) 234-5678',
    email: 'm.webb@hospital.com',
    color: 'bg-amber-500',
    schedule: {
      Mon: { shift: '10:00 AM - 06:00 PM', type: 'OPD' },
      Tue: { shift: '10:00 AM - 06:00 PM', type: 'OPD' },
      Wed: { shift: '08:00 AM - 04:00 PM', type: 'Surgery' },
      Thu: { shift: '10:00 AM - 06:00 PM', type: 'OPD' },
      Fri: { shift: '08:00 AM - 04:00 PM', type: 'Surgery' },
      Sat: { shift: 'Off', type: 'Leave' },
      Sun: { shift: 'Off', type: 'Leave' }
    }
  },
  {
    id: 'doc_3',
    name: 'Dr. Emily Chen',
    specialization: 'Neurology',
    experience: '8 Years',
    rating: 4.8,
    status: 'Off Duty',
    phone: '+1 (555) 345-6789',
    email: 'e.chen@hospital.com',
    color: 'bg-purple-500',
    schedule: {
      Mon: { shift: 'Off', type: 'Leave' },
      Tue: { shift: 'Off', type: 'Leave' },
      Wed: { shift: '12:00 PM - 08:00 PM', type: 'OPD' },
      Thu: { shift: '12:00 PM - 08:00 PM', type: 'OPD' },
      Fri: { shift: '12:00 PM - 08:00 PM', type: 'OPD' },
      Sat: { shift: '09:00 AM - 05:00 PM', type: 'OPD' },
      Sun: { shift: 'On Call', type: 'Emergency' }
    }
  },
  {
    id: 'doc_4',
    name: 'Dr. Priya Singh',
    specialization: 'Pediatrics',
    experience: '10 Years',
    rating: 4.9,
    status: 'Available',
    phone: '+1 (555) 456-7890',
    email: 'p.singh@hospital.com',
    color: 'bg-blue-500',
    schedule: {
      Mon: { shift: '08:00 AM - 02:00 PM', type: 'OPD' },
      Tue: { shift: '08:00 AM - 02:00 PM', type: 'OPD' },
      Wed: { shift: '08:00 AM - 02:00 PM', type: 'OPD' },
      Thu: { shift: '08:00 AM - 02:00 PM', type: 'OPD' },
      Fri: { shift: '08:00 AM - 02:00 PM', type: 'OPD' },
      Sat: { shift: '08:00 AM - 12:00 PM', type: 'OPD' },
      Sun: { shift: 'Off', type: 'Leave' }
    }
  }
];

const SPECIALIZATIONS = ['All Specialties', 'Cardiology', 'Orthopedics', 'Neurology', 'Pediatrics', 'Oncology', 'General Surgery'];

// --- Sub-Components ---

const StatCard = ({ title, value, subtitle, icon: Icon, color }) => (
  <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-start gap-4 transition-all hover:shadow-md">
    <div className={`p-3 rounded-xl ${color} bg-opacity-10 shrink-0`}>
      <Icon size={22} className={color.replace('bg-', 'text-')} />
    </div>
    <div>
      <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider mb-1">{title}</p>
      <h3 className="text-2xl font-bold text-slate-900">{value}</h3>
      <p className="text-xs text-slate-400 mt-1">{subtitle}</p>
    </div>
  </div>
);

const StatusBadge = ({ status }) => {
  const isAvailable = status === 'Available';
  const isBusy = status === 'In Consultation' || status === 'In Surgery';
  
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide border
      ${isAvailable ? 'bg-emerald-50 text-emerald-600 border-emerald-200' : 
        isBusy ? 'bg-amber-50 text-amber-600 border-amber-200' : 
        'bg-slate-100 text-slate-500 border-slate-200'}
    `}>
      {isAvailable ? <CheckCircle2 size={12}/> : isBusy ? <Activity size={12}/> : <XCircle size={12}/>}
      {status}
    </span>
  );
};

// --- Main Component ---

const DoctorManagement = () => {
  const [activeDocId, setActiveDocId] = useState(DOCTORS[0].id);
  const [searchQuery, setSearchQuery] = useState('');
  const [specFilter, setSpecFilter] = useState('All Specialties');

  const activeDoc = DOCTORS.find(d => d.id === activeDocId);

  // Filter Logic
  const filteredDoctors = useMemo(() => {
    return DOCTORS.filter(doc => {
      const matchesSearch = doc.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesSpec = specFilter === 'All Specialties' || doc.specialization === specFilter;
      return matchesSearch && matchesSpec;
    });
  }, [searchQuery, specFilter]);

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Doctor Management</h1>
          <p className="text-slate-500 text-sm mt-1">Manage physician profiles, specializations, and weekly schedules.</p>
        </div>
        <button className="px-5 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-medium hover:bg-indigo-700 transition-colors shadow-md shadow-indigo-200 flex items-center gap-2">
          <UserPlus size={18} /> Add New Doctor
        </button>
      </div>

      {/* KPI STATS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Total Doctors" value={DOCTORS.length} subtitle="Across all departments" icon={Stethoscope} color="bg-blue-500" />
        <StatCard title="Available Now" value="12" subtitle="Ready for consultation" icon={CheckCircle2} color="bg-emerald-500" />
        <StatCard title="In Surgery" value="4" subtitle="Currently operating" icon={Activity} color="bg-amber-500" />
        <StatCard title="On Leave" value="3" subtitle="Off duty today" icon={Clock} color="bg-slate-500" />
      </div>

      {/* MASTER-DETAIL LAYOUT */}
      <div className="flex flex-col lg:flex-row gap-6">
        
        {/* LEFT PANEL: Doctor Directory */}
        <div className="w-full lg:w-96 flex-shrink-0 flex flex-col gap-4">
          
          {/* Filters */}
          <div className="flex flex-col gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="Search by name..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all text-sm shadow-sm" 
              />
            </div>
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <select 
                value={specFilter}
                onChange={(e) => setSpecFilter(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all text-sm shadow-sm appearance-none cursor-pointer text-slate-600 font-medium" 
              >
                {SPECIALIZATIONS.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>

          {/* Roster List */}
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm flex-1 flex flex-col min-h-[500px]">
            <div className="px-4 py-3 border-b border-slate-100 bg-slate-50 flex justify-between items-center">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Doctor Roster</span>
              <span className="bg-indigo-100 text-indigo-700 py-0.5 px-2 rounded-full text-[10px] font-bold">{filteredDoctors.length}</span>
            </div>
            
            <div className="flex-1 overflow-y-auto custom-scrollbar p-2 space-y-1">
              {filteredDoctors.map(doc => {
                const isActive = activeDocId === doc.id;
                const initials = doc.name.replace('Dr. ', '').split(' ').map(n => n[0]).join('');
                
                return (
                  <button
                    key={doc.id}
                    onClick={() => setActiveDocId(doc.id)}
                    className={`w-full text-left p-3 rounded-xl transition-all flex items-start gap-3 ${
                      isActive ? 'bg-indigo-50 border border-indigo-100 shadow-sm' : 'hover:bg-slate-50 border border-transparent'
                    }`}
                  >
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0 shadow-sm ${doc.color}`}>
                      {initials}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className={`font-bold text-sm truncate ${isActive ? 'text-indigo-900' : 'text-slate-800'}`}>{doc.name}</h3>
                      <p className="text-xs text-slate-500 truncate mt-0.5">{doc.specialization}</p>
                      <div className="mt-2">
                        <StatusBadge status={doc.status} />
                      </div>
                    </div>
                  </button>
                );
              })}
              {filteredDoctors.length === 0 && (
                <div className="p-8 text-center text-slate-500 text-sm">
                  No doctors found matching criteria.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* RIGHT PANEL: Doctor Details & Schedule */}
        <div className="flex-1 bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col min-h-[600px] overflow-hidden">
          <AnimatePresence mode="wait">
            {activeDoc && (
              <motion.div
                key={activeDocId}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col h-full"
              >
                
                {/* Profile Header */}
                <div className="p-6 border-b border-slate-100 bg-slate-50/50">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="flex items-start gap-5">
                      <div className={`w-20 h-20 rounded-2xl flex items-center justify-center text-white text-2xl font-bold shadow-md ${activeDoc.color}`}>
                         {activeDoc.name.replace('Dr. ', '').split(' ').map(n => n[0]).join('')}
                      </div>
                      <div className="pt-1">
                        <div className="flex items-center gap-3 mb-1.5">
                          <h2 className="text-2xl font-bold text-slate-900">{activeDoc.name}</h2>
                          <StatusBadge status={activeDoc.status} />
                        </div>
                        <div className="flex flex-wrap items-center gap-3 text-sm text-slate-600 font-medium">
                          <span className="flex items-center gap-1.5 bg-white border border-slate-200 px-2.5 py-1 rounded-md shadow-sm">
                            <Stethoscope size={14} className="text-indigo-500"/> {activeDoc.specialization}
                          </span>
                          <span className="flex items-center gap-1.5 bg-white border border-slate-200 px-2.5 py-1 rounded-md shadow-sm">
                            <Clock size={14} className="text-amber-500"/> {activeDoc.experience}
                          </span>
                          <span className="flex items-center gap-1.5 bg-white border border-slate-200 px-2.5 py-1 rounded-md shadow-sm text-amber-600">
                            <Star size={14} fill="currentColor"/> {activeDoc.rating}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors shadow-sm flex items-center gap-2">
                        <Edit size={16} /> Edit Profile
                      </button>
                    </div>
                  </div>

                  {/* Contact Info Row */}
                  <div className="flex flex-wrap items-center gap-6 mt-6 pt-6 border-t border-slate-200/60">
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                      <Mail size={16} className="text-slate-400" /> {activeDoc.email}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                      <Phone size={16} className="text-slate-400" /> {activeDoc.phone}
                    </div>
                  </div>
                </div>

                {/* Schedule Management Section */}
                <div className="p-6 flex-1 overflow-y-auto">
                  <div className="flex justify-between items-center mb-6">
                    <div>
                      <h3 className="font-bold text-slate-800 text-lg flex items-center gap-2">
                        <Calendar size={20} className="text-indigo-500"/> Weekly Schedule
                      </h3>
                      <p className="text-sm text-slate-500 mt-0.5">Define working hours, surgery blocks, and days off.</p>
                    </div>
                    <button className="text-sm font-medium text-indigo-600 hover:text-indigo-800 transition-colors">
                      Modify Roster
                    </button>
                  </div>

                  {/* Schedule Matrix */}
                  <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
                    <div className="grid grid-cols-7 border-b border-slate-100 bg-slate-50 divide-x divide-slate-100">
                      {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                        <div key={day} className="py-3 text-center text-xs font-bold text-slate-500 uppercase tracking-wider">
                          {day}
                        </div>
                      ))}
                    </div>
                    <div className="grid grid-cols-7 divide-x divide-slate-100">
                      {Object.entries(activeDoc.schedule).map(([day, details]) => {
                        const isOff = details.shift === 'Off';
                        const isEmergency = details.type === 'Emergency';
                        const isSurgery = details.type === 'Surgery';

                        return (
                          <div key={day} className={`p-4 h-32 flex flex-col items-center justify-center text-center transition-colors hover:bg-slate-50 ${isOff ? 'bg-slate-50/50' : ''}`}>
                            {isOff ? (
                              <span className="text-slate-400 font-medium text-sm">Day Off</span>
                            ) : (
                              <>
                                <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border mb-2
                                  ${isSurgery ? 'bg-rose-50 text-rose-600 border-rose-200' : 
                                    isEmergency ? 'bg-amber-50 text-amber-600 border-amber-200' : 
                                    'bg-indigo-50 text-indigo-600 border-indigo-200'}
                                `}>
                                  {details.type}
                                </span>
                                <span className="text-xs font-semibold text-slate-800 leading-tight">
                                  {details.shift.split(' - ')[0]}<br/><span className="text-slate-400 font-normal">to</span><br/>{details.shift.split(' - ')[1] || ''}
                                </span>
                              </>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                  
                  {/* Next Availability Banner */}
                  <div className="mt-6 bg-indigo-50 border border-indigo-100 rounded-xl p-4 flex items-center justify-between">
                     <div className="flex items-center gap-3">
                       <div className="p-2 bg-white rounded-lg text-indigo-600 shadow-sm"><Clock size={20}/></div>
                       <div>
                         <h4 className="text-sm font-bold text-indigo-900">Next Available Slot</h4>
                         <p className="text-xs text-indigo-700 mt-0.5">Today at 02:30 PM (OPD Consultation)</p>
                       </div>
                     </div>
                     <button className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg shadow-sm hover:bg-indigo-700 transition-colors">
                       Force Override
                     </button>
                  </div>

                </div>

              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
};

export default DoctorManagement;