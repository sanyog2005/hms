import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Calendar, Clock, User, Stethoscope, 
  Search, Plus, Edit3, XCircle, 
  CheckCircle2, ChevronRight, ArrowLeft, 
  Filter, AlertCircle, Phone, CalendarCheck
} from 'lucide-react';

// --- Mock Data ---
const DOCTORS = [
  { id: 'd1', name: 'Dr. Sarah Jenkins', dept: 'Cardiology', availability: '9 AM - 5 PM' },
  { id: 'd2', name: 'Dr. Rahul Verma', dept: 'Neurology', availability: '10 AM - 4 PM' },
  { id: 'd3', name: 'Dr. Priya Singh', dept: 'Pediatrics', availability: '9 AM - 1 PM' },
];

const INITIAL_APPOINTMENTS = [
  { id: 'APT-101', patient: 'Rajesh Kumar', doctor: 'Dr. Sarah Jenkins', time: '09:30 AM', date: '2026-03-12', status: 'Confirmed', type: 'Consultation' },
  { id: 'APT-102', patient: 'Smriti Irani', doctor: 'Dr. Rahul Verma', time: '10:15 AM', date: '2026-03-12', status: 'Confirmed', type: 'Follow-up' },
  { id: 'APT-103', patient: 'Amit Patel', doctor: 'Dr. Priya Singh', time: '11:00 AM', date: '2026-03-12', status: 'Pending', type: 'Routine' },
];

// --- Sub-Components ---

const StatCard = ({ title, value, icon: Icon, color }) => (
  <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-start gap-4 transition-all hover:shadow-md">
    <div className={`p-3 rounded-xl ${color} bg-opacity-10 shrink-0`}>
      <Icon size={22} className={color.replace('bg-', 'text-')} />
    </div>
    <div>
      <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider mb-1">{title}</p>
      <h3 className="text-2xl font-bold text-slate-900">{value}</h3>
    </div>
  </div>
);

// --- Main Page Component ---

const AppointmentBooking = () => {
  const [viewMode, setViewMode] = useState('list'); // 'list' | 'book' | 'reschedule'
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedApt, setSelectedApt] = useState(null);

  // Filter Logic
  const filteredAppointments = useMemo(() => {
    return INITIAL_APPOINTMENTS.filter(apt => 
      apt.patient.toLowerCase().includes(searchQuery.toLowerCase()) || 
      apt.id.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const handleAction = (mode, apt = null) => {
    setSelectedApt(apt);
    setViewMode(mode);
  };

  const renderBookingForm = (isReschedule = false) => (
    <motion.div 
      initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
      className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col min-h-[500px]"
    >
      <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900">{isReschedule ? 'Reschedule' : 'Book'} Appointment</h2>
          <p className="text-sm text-slate-500 mt-1">
            {isReschedule ? `Modifying appointment for ${selectedApt?.patient}` : 'Select patient and assign a clinical slot.'}
          </p>
        </div>
        <button onClick={() => setViewMode('list')} className="p-2 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors text-slate-600 flex items-center gap-2 text-sm font-medium">
          <ArrowLeft size={16}/> Back
        </button>
      </div>

      <div className="p-8 flex-1">
        <form className="max-w-2xl mx-auto space-y-6" onSubmit={(e) => { e.preventDefault(); setViewMode('list'); }}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1.5 md:col-span-2">
              <label className="text-sm font-semibold text-slate-700">Patient Search *</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                <input type="text" placeholder="Search by UHID or Name" defaultValue={selectedApt?.patient || ''} className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none text-sm" required />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-slate-700">Consulting Doctor *</label>
              <select className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm appearance-none" defaultValue={selectedApt?.doctor || ''}>
                {DOCTORS.map(doc => <option key={doc.id}>{doc.name} ({doc.dept})</option>)}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-slate-700">Visit Type</label>
              <select className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm appearance-none" defaultValue={selectedApt?.type || ''}>
                <option>Consultation</option><option>Follow-up</option><option>Routine</option><option>Emergency</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-slate-700">Date *</label>
              <input type="date" defaultValue={selectedApt?.date || '2026-03-12'} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm" required />
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-slate-700">Available Time Slots *</label>
              <select className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm appearance-none" defaultValue={selectedApt?.time || ''}>
                <option>09:00 AM</option><option>09:30 AM</option><option>10:00 AM</option><option>11:00 AM</option>
              </select>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-100 flex justify-end gap-3">
            <button type="button" onClick={() => setViewMode('list')} className="px-5 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl text-sm font-medium hover:bg-slate-50 transition-colors">
              Discard
            </button>
            <button type="submit" className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-bold hover:bg-indigo-700 transition-colors shadow-md shadow-indigo-200 flex items-center gap-2">
              <CheckCircle2 size={18} /> {isReschedule ? 'Confirm Change' : 'Book Appointment'}
            </button>
          </div>
        </form>
      </div>
    </motion.div>
  );

  const renderAptList = () => (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      
      {/* Search & Filters */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="relative w-full sm:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" placeholder="Search by patient name or ID..." 
            value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none text-sm transition-all shadow-sm"
          />
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <button className="flex-1 sm:flex-none px-4 py-2.5 bg-white border border-slate-200 text-slate-600 rounded-xl text-sm font-medium hover:bg-slate-50 flex items-center justify-center gap-2">
            <Filter size={16} /> All Doctors
          </button>
        </div>
      </div>

      {/* Appointment Table */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500 font-bold border-b border-slate-100 uppercase tracking-tighter text-[11px]">
              <tr>
                <th className="p-4 pl-6">Patient Details</th>
                <th className="p-4">Doctor / Dept</th>
                <th className="p-4">Time Slot</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right pr-6">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredAppointments.map((apt) => (
                <tr key={apt.id} className="hover:bg-slate-50 transition-colors group">
                  <td className="p-4 pl-6">
                    <p className="font-bold text-slate-900">{apt.patient}</p>
                    <p className="text-[10px] text-slate-500 font-mono mt-0.5">{apt.id}</p>
                  </td>
                  <td className="p-4">
                    <p className="font-semibold text-slate-700 text-xs">{apt.doctor}</p>
                    <p className="text-[10px] text-indigo-500 font-bold uppercase mt-0.5">{apt.type}</p>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2 text-slate-600">
                      <Clock size={14} className="text-slate-400"/>
                      <span className="font-medium">{apt.time}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide border ${
                      apt.status === 'Confirmed' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-amber-50 text-amber-700 border-amber-200'
                    }`}>
                      {apt.status}
                    </span>
                  </td>
                  <td className="p-4 text-right pr-6">
                    <div className="flex justify-end gap-2">
                      <button 
                        onClick={() => handleAction('reschedule', apt)}
                        className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                        title="Reschedule"
                      >
                        <Edit3 size={16}/>
                      </button>
                      <button 
                        onClick={() => alert(`Cancel ${apt.id}?`)}
                        className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                        title="Cancel"
                      >
                        <XCircle size={16}/>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredAppointments.length === 0 && (
            <div className="p-12 text-center text-slate-400 italic">No appointments found.</div>
          )}
        </div>
      </div>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Booking Center</h1>
          <p className="text-slate-500 text-sm mt-1">Manage patient intake, schedule new visits, and modify existing slots.</p>
        </div>
        {viewMode === 'list' && (
          <button 
            onClick={() => handleAction('book')}
            className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-bold hover:bg-indigo-700 transition-colors shadow-md shadow-indigo-200 flex items-center gap-2"
          >
            <Plus size={18} /> New Booking
          </button>
        )}
      </div>

      {/* KPI STATS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Total Today" value="42" icon={CalendarCheck} color="bg-indigo-500" />
        <StatCard title="Available Slots" value="18" icon={Clock} color="bg-emerald-500" />
        <StatCard title="Cancellations" value="2" icon={XCircle} color="bg-rose-500" />
        <StatCard title="Walk-ins" value="6" icon={User} color="bg-blue-500" />
      </div>

      {/* DYNAMIC VIEW AREA */}
      <AnimatePresence mode="wait">
        {viewMode === 'list' && renderAptList()}
        {viewMode === 'book' && renderBookingForm(false)}
        {viewMode === 'reschedule' && renderBookingForm(true)}
      </AnimatePresence>

    </div>
  );
};

export default AppointmentBooking;