import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Calendar as CalendarIcon, Clock, User, Stethoscope, 
  Search, Plus, ChevronLeft, ChevronRight, Edit2, 
  XCircle, CheckCircle2, AlertCircle, Phone, FileText,
  MoreVertical, ArrowLeft
} from 'lucide-react';

// --- Mock Data ---
const DOCTORS = ['Dr. Sarah Jenkins (Cardiology)', 'Dr. Marcus Webb (Orthopedics)', 'Dr. Priya Singh (Pediatrics)', 'Dr. Rahul Verma (Neurology)'];

const INITIAL_APPOINTMENTS = [
  { id: 'apt_1', patient: 'Rajesh Kumar', phone: '+91 98765 43210', doctor: 'Dr. Sarah Jenkins', dept: 'Cardiology', date: 15, time: '09:00 AM', type: 'Consultation', status: 'Confirmed', color: 'bg-emerald-500' },
  { id: 'apt_2', patient: 'Smriti Irani', phone: '+91 98765 43211', doctor: 'Dr. Marcus Webb', dept: 'Orthopedics', date: 15, time: '10:30 AM', type: 'Follow-up', status: 'Checked In', color: 'bg-blue-500' },
  { id: 'apt_3', patient: 'Amit Patel', phone: '+91 98765 43212', doctor: 'Dr. Priya Singh', dept: 'Pediatrics', date: 15, time: '11:15 AM', type: 'Vaccination', status: 'Pending', color: 'bg-amber-500' },
  { id: 'apt_4', patient: 'Neha Sharma', phone: '+91 98765 43213', doctor: 'Dr. Rahul Verma', dept: 'Neurology', date: 15, time: '02:00 PM', type: 'Consultation', status: 'Cancelled', color: 'bg-rose-500' },
  { id: 'apt_5', patient: 'Vikram Singh', phone: '+91 98765 43214', doctor: 'Dr. Sarah Jenkins', dept: 'Cardiology', date: 16, time: '09:30 AM', type: 'Follow-up', status: 'Confirmed', color: 'bg-emerald-500' },
];

const STATUS_FILTERS = ['All Status', 'Confirmed', 'Checked In', 'Pending', 'Cancelled'];

// --- Sub-Components ---

const StatusBadge = ({ status }) => {
  const config = {
    'Confirmed': 'bg-emerald-50 text-emerald-700 border-emerald-200',
    'Checked In': 'bg-blue-50 text-blue-700 border-blue-200',
    'Pending': 'bg-amber-50 text-amber-700 border-amber-200',
    'Cancelled': 'bg-rose-50 text-rose-700 border-rose-200',
  };
  return (
    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide border flex items-center gap-1 ${config[status]}`}>
      {status === 'Confirmed' && <CheckCircle2 size={12}/>}
      {status === 'Checked In' && <User size={12}/>}
      {status === 'Pending' && <Clock size={12}/>}
      {status === 'Cancelled' && <XCircle size={12}/>}
      {status}
    </span>
  );
};

// --- Main Component ---

const AppointmentManagement = () => {
  const [appointments, setAppointments] = useState(INITIAL_APPOINTMENTS);
  const [selectedDate, setSelectedDate] = useState(15); // Mocking current day as 15
  const [statusFilter, setStatusFilter] = useState('All Status');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('agenda'); // 'agenda' | 'booking' | 'reschedule'
  const [activeApt, setActiveApt] = useState(null);

  // Derived state for the agenda list
  const filteredAppointments = useMemo(() => {
    return appointments.filter(apt => {
      const matchesDate = apt.date === selectedDate;
      const matchesStatus = statusFilter === 'All Status' || apt.status === statusFilter;
      const matchesSearch = apt.patient.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            apt.doctor.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesDate && matchesStatus && matchesSearch;
    }).sort((a, b) => {
      // Simple time sorting mock
      return new Date('1970/01/01 ' + a.time) - new Date('1970/01/01 ' + b.time);
    });
  }, [appointments, selectedDate, statusFilter, searchQuery]);

  // Action Handlers
  const handleCancel = (id) => {
    if(window.confirm('Are you sure you want to cancel this appointment?')) {
      setAppointments(appointments.map(apt => apt.id === id ? { ...apt, status: 'Cancelled' } : apt));
    }
  };

  const initReschedule = (apt) => {
    setActiveApt(apt);
    setViewMode('reschedule');
  };

  // --- Renderers ---

  const renderCalendarSidebar = () => {
    const daysInMonth = Array.from({length: 30}, (_, i) => i + 1);
    const startDayOffset = 2; // Simulating month starts on Wednesday

    return (
      <div className="w-full lg:w-80 flex-shrink-0 flex flex-col gap-6">
        
        {/* Mini Calendar */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-slate-800">October 2024</h3>
            <div className="flex gap-1">
              <button className="p-1 hover:bg-slate-100 rounded text-slate-500"><ChevronLeft size={18}/></button>
              <button className="p-1 hover:bg-slate-100 rounded text-slate-500"><ChevronRight size={18}/></button>
            </div>
          </div>
          
          <div className="grid grid-cols-7 gap-1 text-center mb-2">
            {['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map(day => (
              <div key={day} className="text-xs font-bold text-slate-400">{day}</div>
            ))}
          </div>
          
          <div className="grid grid-cols-7 gap-1">
            {Array.from({length: startDayOffset}).map((_, i) => <div key={`empty-${i}`}/>)}
            {daysInMonth.map(day => {
              const isSelected = selectedDate === day;
              const hasApts = appointments.some(a => a.date === day && a.status !== 'Cancelled');
              
              return (
                <button 
                  key={day}
                  onClick={() => { setSelectedDate(day); setViewMode('agenda'); }}
                  className={`
                    h-8 rounded-full flex items-center justify-center text-sm font-medium relative transition-all
                    ${isSelected ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-700 hover:bg-slate-100'}
                  `}
                >
                  {day}
                  {hasApts && !isSelected && <span className="absolute bottom-1 w-1 h-1 bg-indigo-400 rounded-full"></span>}
                </button>
              );
            })}
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-4">
          <h3 className="font-bold text-slate-800 text-sm uppercase tracking-wider">Filters</h3>
          
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input 
              type="text" 
              placeholder="Search patients..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:border-indigo-500 text-sm"
            />
          </div>

          <div className="space-y-2">
            {STATUS_FILTERS.map(status => (
              <label key={status} className="flex items-center gap-3 cursor-pointer group">
                <input 
                  type="radio" 
                  name="statusFilter"
                  checked={statusFilter === status}
                  onChange={() => setStatusFilter(status)}
                  className="w-4 h-4 text-indigo-600 border-slate-300 focus:ring-indigo-500"
                />
                <span className="text-sm font-medium text-slate-600 group-hover:text-slate-900 transition-colors">{status}</span>
              </label>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const renderAgendaView = () => (
    <motion.div key="agenda" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} className="flex-1 flex flex-col">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col h-full min-h-[600px] overflow-hidden">
        
        {/* Agenda Header */}
        <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <CalendarIcon size={20} className="text-indigo-500" /> Daily Agenda
            </h2>
            <p className="text-sm text-slate-500 mt-1">Showing appointments for Oct {selectedDate}, 2024</p>
          </div>
          <span className="bg-indigo-100 text-indigo-700 py-1 px-3 rounded-full text-xs font-bold">{filteredAppointments.length} Appointments</span>
        </div>

        {/* Appointment List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50/30">
          <AnimatePresence>
            {filteredAppointments.map((apt) => (
              <motion.div 
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                key={apt.id} 
                className={`bg-white p-5 rounded-xl border shadow-sm flex flex-col sm:flex-row gap-4 sm:items-center justify-between transition-colors hover:border-indigo-200 group ${apt.status === 'Cancelled' ? 'opacity-60 grayscale-[0.5]' : 'border-slate-200'}`}
              >
                
                {/* Left: Time & Core Info */}
                <div className="flex gap-4 sm:items-center">
                  <div className="w-24 shrink-0 text-center py-2 px-3 bg-slate-50 rounded-lg border border-slate-100">
                    <p className="text-sm font-bold text-slate-800">{apt.time.split(' ')[0]}</p>
                    <p className="text-[10px] font-bold text-slate-500 uppercase">{apt.time.split(' ')[1]}</p>
                  </div>
                  
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-bold text-slate-900 text-base">{apt.patient}</h4>
                      <StatusBadge status={apt.status} />
                    </div>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 font-medium">
                      <span className="flex items-center gap-1.5"><Stethoscope size={14} className="text-indigo-400"/> {apt.doctor}</span>
                      <span className="flex items-center gap-1.5"><FileText size={14} className="text-amber-400"/> {apt.type}</span>
                      <span className="flex items-center gap-1.5"><Phone size={14} className="text-emerald-400"/> {apt.phone}</span>
                    </div>
                  </div>
                </div>

                {/* Right: Actions */}
                <div className="flex items-center gap-2 sm:opacity-0 group-hover:opacity-100 transition-opacity justify-end">
                  <button 
                    onClick={() => initReschedule(apt)}
                    disabled={apt.status === 'Cancelled'}
                    className="px-3 py-1.5 text-xs font-bold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded-lg transition-colors flex items-center gap-1.5 disabled:opacity-50"
                  >
                    <Edit2 size={14} /> Reschedule
                  </button>
                  <button 
                    onClick={() => handleCancel(apt.id)}
                    disabled={apt.status === 'Cancelled'}
                    className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50"
                    title="Cancel Appointment"
                  >
                    <XCircle size={18} />
                  </button>
                </div>
                
              </motion.div>
            ))}
          </AnimatePresence>

          {filteredAppointments.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4 text-slate-400">
                <CalendarIcon size={24} />
              </div>
              <h3 className="text-slate-800 font-bold">No appointments found</h3>
              <p className="text-slate-500 text-sm mt-1">Try changing the date or adjusting your filters.</p>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );

  const renderBookingForm = () => (
    <motion.div key="booking" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="flex-1">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden min-h-[600px] flex flex-col">
        
        <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              {viewMode === 'reschedule' ? 'Reschedule Appointment' : 'Book New Appointment'}
            </h2>
            <p className="text-sm text-slate-500 mt-1">Fill in the details to block calendar availability.</p>
          </div>
          <button onClick={() => setViewMode('agenda')} className="p-2 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors text-slate-600 flex items-center gap-2 text-sm font-medium">
            <ArrowLeft size={16}/> Back to Agenda
          </button>
        </div>

        <div className="p-6 sm:p-8 flex-1 overflow-y-auto">
          <form className="max-w-2xl mx-auto space-y-6" onSubmit={(e) => { e.preventDefault(); setViewMode('agenda'); }}>
            
            {/* Patient Info */}
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-slate-800 uppercase tracking-wider border-b border-slate-100 pb-2">Patient Details</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-slate-700">Full Name *</label>
                  <input type="text" defaultValue={activeApt?.patient || ''} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all text-sm" required />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-slate-700">Phone Number *</label>
                  <input type="tel" defaultValue={activeApt?.phone || ''} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all text-sm" required />
                </div>
              </div>
            </div>

            {/* Appointment Info */}
            <div className="space-y-4 pt-4">
              <h4 className="text-sm font-bold text-slate-800 uppercase tracking-wider border-b border-slate-100 pb-2">Schedule Details</h4>
              
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-slate-700">Select Doctor & Department *</label>
                <select className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all text-sm appearance-none" defaultValue={activeApt ? `${activeApt.doctor} (${activeDept})` : ''}>
                  <option value="" disabled>Choose a physician...</option>
                  {DOCTORS.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-slate-700">Date *</label>
                  <input type="date" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all text-sm" required />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-slate-700">Time Slot *</label>
                  <select className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all text-sm appearance-none" required>
                    <option value="" disabled>Select time...</option>
                    <option>09:00 AM</option>
                    <option>09:30 AM</option>
                    <option>10:00 AM</option>
                    <option>11:00 AM</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5 pt-2">
                <label className="text-sm font-semibold text-slate-700">Reason for Visit / Notes</label>
                <textarea rows="3" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all text-sm resize-none"></textarea>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-100 flex justify-end gap-3">
              <button type="button" onClick={() => setViewMode('agenda')} className="px-5 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl text-sm font-medium hover:bg-slate-50 transition-colors">
                Cancel
              </button>
              <button type="submit" className="px-5 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-medium hover:bg-indigo-700 transition-colors shadow-md shadow-indigo-200 flex items-center gap-2">
                <CheckCircle2 size={18} /> {viewMode === 'reschedule' ? 'Confirm Reschedule' : 'Confirm Booking'}
              </button>
            </div>

          </form>
        </div>
      </div>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Appointments</h1>
          <p className="text-slate-500 text-sm mt-1">Manage patient bookings, doctor schedules, and daily agendas.</p>
        </div>
        {viewMode === 'agenda' && (
          <button 
            onClick={() => { setActiveApt(null); setViewMode('booking'); }}
            className="px-5 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-medium hover:bg-indigo-700 transition-colors shadow-md shadow-indigo-200 flex items-center gap-2"
          >
            <Plus size={18} /> Book Appointment
          </button>
        )}
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Only show calendar sidebar when in agenda mode to give the form full focus */}
        {viewMode === 'agenda' && renderCalendarSidebar()}

        <AnimatePresence mode="wait">
          {viewMode === 'agenda' ? renderAgendaView() : renderBookingForm()}
        </AnimatePresence>
      </div>

    </div>
  );
};

export default AppointmentManagement;