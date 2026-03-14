import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, UserPlus, Ticket, Clock, 
  Search, Plus, CheckCircle2, ChevronRight, 
  Phone, MapPin, Building2, Calendar, 
  ArrowLeft, MoreVertical, Play, SkipForward,
  UserCheck, AlertCircle
} from 'lucide-react';

// --- Mock Data ---
const RECEPTION_STATS = [
  { title: "Today's Appts", value: "42", subtitle: "12 completed", icon: Calendar, color: "bg-blue-500" },
  { title: "In Waiting Room", value: "8", subtitle: "Avg wait: 15m", icon: Clock, color: "bg-amber-500" },
  { title: "Current Token", value: "#24", subtitle: "Dr. Sarah Jenkins", icon: Ticket, color: "bg-indigo-500" },
  { title: "New Registrations", value: "6", subtitle: "Today", icon: UserPlus, color: "bg-emerald-500" },
];

const LIVE_QUEUE = [
  { token: '24', patient: 'Rajesh Kumar', doctor: 'Dr. Sarah Jenkins', dept: 'Cardiology', waitTime: '12m', status: 'Calling' },
  { token: '25', patient: 'Smriti Irani', doctor: 'Dr. Rahul Verma', dept: 'Neurology', waitTime: '25m', status: 'Waiting' },
  { token: '26', patient: 'Amit Patel', doctor: 'Dr. Priya Singh', dept: 'Pediatrics', waitTime: '40m', status: 'Waiting' },
  { token: '27', patient: 'Neha Sharma', doctor: 'Dr. Sarah Jenkins', dept: 'Cardiology', waitTime: '55m', status: 'Waiting' },
];

const SCHEDULED_APPTS = [
  { time: '02:00 PM', patient: 'Vikram Singh', phone: '+91 98XXX-XXXXX', doctor: 'Dr. Vikram Das', type: 'Consultation' },
  { time: '02:30 PM', patient: 'Sanjay Dutt', phone: '+91 97XXX-XXXXX', doctor: 'Dr. Priya Singh', type: 'Follow-up' },
  { time: '03:00 PM', patient: 'Anil Kapoor', phone: '+91 96XXX-XXXXX', doctor: 'Dr. Sarah Jenkins', type: 'Review' },
];

// --- Sub-Components ---

const StatCard = ({ title, value, subtitle, icon: Icon, color, index }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }}
    className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-start gap-4"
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

// --- Main Dashboard Component ---

const ReceptionDashboard = () => {
  const [viewMode, setViewMode] = useState('dashboard'); // 'dashboard' | 'registration'
  const [activeTab, setActiveTab] = useState('queue'); // 'queue' | 'schedule'
  const [searchQuery, setSearchQuery] = useState('');

  const renderRegistration = () => (
    <motion.div 
      initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
      className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col min-h-[600px]"
    >
      <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Patient Registration</h2>
          <p className="text-sm text-slate-500 mt-1">Create a new digital record for a walk-in patient.</p>
        </div>
        <button onClick={() => setViewMode('dashboard')} className="p-2 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors text-slate-600 flex items-center gap-2 text-sm font-medium">
          <ArrowLeft size={16}/> Back
        </button>
      </div>

      <div className="p-8 flex-1 overflow-y-auto">
        <form className="max-w-3xl mx-auto space-y-8" onSubmit={(e) => { e.preventDefault(); setViewMode('dashboard'); }}>
          
          {/* Basic Info */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-indigo-600 uppercase tracking-widest border-b border-slate-100 pb-2">Primary Information</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-slate-700">Patient Full Name *</label>
                <input type="text" placeholder="First & Last Name" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none text-sm" required />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-slate-700">Mobile Number *</label>
                <div className="relative">
                  <Phone size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input type="tel" placeholder="+91 00000-00000" className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none text-sm" required />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-slate-700">Age *</label>
                  <input type="number" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-slate-700">Gender *</label>
                  <select className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm">
                    <option>Male</option><option>Female</option><option>Other</option>
                  </select>
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-slate-700">Blood Group</label>
                <select className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm">
                  <option>Unknown</option><option>A+</option><option>A-</option><option>B+</option><option>B-</option><option>O+</option><option>O-</option><option>AB+</option><option>AB-</option>
                </select>
              </div>
            </div>
          </div>

          {/* Visit Assignment */}
          <div className="space-y-4 pt-4">
            <h4 className="text-xs font-bold text-indigo-600 uppercase tracking-widest border-b border-slate-100 pb-2">Visit Details</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-slate-700">Department *</label>
                <div className="relative">
                  <Building2 size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <select className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm appearance-none">
                    <option>General Medicine</option><option>Cardiology</option><option>Pediatrics</option><option>Orthopedics</option>
                  </select>
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-slate-700">Consulting Doctor *</label>
                <select className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm appearance-none">
                  <option>Dr. Sarah Jenkins</option><option>Dr. Rahul Verma</option><option>Dr. Priya Singh</option>
                </select>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-100 flex justify-end gap-3">
            <button type="button" onClick={() => setViewMode('dashboard')} className="px-5 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl text-sm font-medium hover:bg-slate-50 transition-colors">
              Cancel
            </button>
            <button type="submit" className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-bold hover:bg-indigo-700 transition-colors shadow-md shadow-indigo-200 flex items-center gap-2">
              <UserCheck size={18} /> Register & Generate Token
            </button>
          </div>
        </form>
      </div>
    </motion.div>
  );

  const renderDashboard = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {RECEPTION_STATS.map((stat, idx) => (
          <StatCard key={idx} {...stat} index={idx} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Main List Section */}
        <div className="lg:col-span-2 space-y-4">
          
          {/* Tabs & Search */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex bg-slate-100 p-1 rounded-xl w-full sm:w-auto">
              <button onClick={() => setActiveTab('queue')} className={`flex-1 sm:flex-none px-6 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'queue' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500'}`}>
                Live Queue
              </button>
              <button onClick={() => setActiveTab('schedule')} className={`flex-1 sm:flex-none px-6 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'schedule' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500'}`}>
                Today's Schedule
              </button>
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input 
                type="text" 
                placeholder="Search patient..." 
                className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>
          </div>

          {/* Data List */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden min-h-[400px]">
            <AnimatePresence mode="wait">
              {activeTab === 'queue' ? (
                <motion.div key="queue" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="divide-y divide-slate-50">
                   {LIVE_QUEUE.map((item) => (
                    <div key={item.token} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-600 flex flex-col items-center justify-center shrink-0">
                          <span className="text-[10px] font-bold uppercase leading-none mb-1">Token</span>
                          <span className="text-lg font-black leading-none">{item.token}</span>
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-900">{item.patient}</h4>
                          <p className="text-xs text-slate-500 font-medium">{item.doctor} • {item.dept}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-6">
                        <div className="text-right hidden sm:block">
                          <p className="text-[10px] font-bold text-slate-400 uppercase">Wait Time</p>
                          <p className="text-sm font-bold text-slate-700">{item.waitTime}</p>
                        </div>
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase border ${item.status === 'Calling' ? 'bg-emerald-50 text-emerald-600 border-emerald-200 animate-pulse' : 'bg-amber-50 text-amber-600 border-amber-200'}`}>
                          {item.status}
                        </span>
                        <button className="p-2 text-slate-400 hover:text-indigo-600 rounded-lg"><MoreVertical size={18}/></button>
                      </div>
                    </div>
                  ))}
                </motion.div>
              ) : (
                <motion.div key="schedule" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="divide-y divide-slate-50">
                  {SCHEDULED_APPTS.map((item, idx) => (
                    <div key={idx} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 text-slate-500 flex flex-col items-center justify-center shrink-0">
                          <Clock size={18} />
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-900">{item.patient}</h4>
                          <p className="text-xs text-slate-500 font-medium">{item.doctor} • {item.time}</p>
                        </div>
                      </div>
                      <button className="px-4 py-2 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 rounded-lg text-xs font-bold transition-colors">
                        Check In
                      </button>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Right Panel: Token Console */}
        <div className="space-y-6">
          <div className="bg-indigo-600 rounded-3xl p-6 text-white shadow-xl shadow-indigo-200 relative overflow-hidden">
             <div className="relative z-10">
                <div className="flex justify-between items-center mb-8">
                  <h3 className="font-bold text-indigo-100 uppercase tracking-widest text-xs">Token Console</h3>
                  <span className="bg-indigo-500/50 px-2 py-1 rounded-lg text-[10px] font-bold">LIVE</span>
                </div>
                
                <div className="text-center mb-8">
                  <p className="text-indigo-200 text-sm font-medium mb-1">Now Serving</p>
                  <h2 className="text-7xl font-black">#24</h2>
                  <p className="mt-4 text-lg font-bold">Rajesh Kumar</p>
                  <p className="text-indigo-200 text-xs">Assigned to Room 102 • Cardiology</p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <button className="bg-white/10 hover:bg-white/20 backdrop-blur-md py-3 rounded-2xl flex flex-col items-center gap-1 transition-all">
                    <SkipForward size={20} />
                    <span className="text-[10px] font-bold uppercase">Skip</span>
                  </button>
                  <button className="bg-emerald-500 hover:bg-emerald-600 py-3 rounded-2xl flex flex-col items-center gap-1 shadow-lg shadow-emerald-900/20 transition-all">
                    <Play size={20} />
                    <span className="text-[10px] font-bold uppercase">Next Token</span>
                  </button>
                </div>
             </div>
             {/* Decorative Background Icon */}
             <Ticket size={160} className="absolute -bottom-10 -right-10 text-white opacity-10 rotate-12" />
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
             <h3 className="text-sm font-bold text-slate-800 mb-4 flex items-center gap-2">
               <AlertCircle size={16} className="text-amber-500" /> Waitlist Alerts
             </h3>
             <div className="space-y-3">
                <div className="p-3 bg-rose-50 border border-rose-100 rounded-xl">
                  <p className="text-[10px] font-bold text-rose-600 uppercase mb-1">Urgent Review</p>
                  <p className="text-xs font-bold text-slate-800">Sanjay Dutt waiting for 45m</p>
                </div>
             </div>
          </div>
        </div>

      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800">
      
      {/* GLOBAL HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Front Desk</h1>
          <p className="text-slate-500 text-sm mt-1">Hospital main reception & patient flow management.</p>
        </div>
        {viewMode === 'dashboard' && (
          <button 
            onClick={() => setViewMode('registration')}
            className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-bold hover:bg-indigo-700 transition-colors shadow-md shadow-indigo-200 flex items-center gap-2"
          >
            <UserPlus size={18} /> New Registration
          </button>
        )}
      </div>

      <AnimatePresence mode="wait">
        {viewMode === 'dashboard' ? renderDashboard() : renderRegistration()}
      </AnimatePresence>

    </div>
  );
};

export default ReceptionDashboard;