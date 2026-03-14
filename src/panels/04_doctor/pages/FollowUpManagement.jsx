import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CalendarClock, UserPlus, Search, Bell, 
  ChevronRight, Clock, CheckCircle2, AlertCircle, 
  FileText, Plus, Phone, Mail, ArrowLeft,
  Calendar, RotateCcw, Filter, MoreHorizontal
} from 'lucide-react';

// --- Mock Data ---
const UPCOMING_FOLLOWUPS = [
  { id: 'f1', patient: 'Amit Patel', phone: '+91 98765 43210', date: 'Mar 15, 2026', type: 'Post-Op Review', status: 'Scheduled', priority: 'High' },
  { id: 'f2', patient: 'Smriti Irani', phone: '+91 98765 43211', date: 'Mar 18, 2026', type: 'Medication Adjustment', status: 'Pending Confirmation', priority: 'Medium' },
  { id: 'f3', patient: 'Rajesh Kumar', phone: '+91 98765 43212', date: 'Mar 12, 2026', type: 'Routine Checkup', status: 'Due Today', priority: 'Normal' },
];

const FOLLOWUP_TYPES = [
  'Routine Checkup', 'Post-Op Review', 'Medication Adjustment', 
  'Lab Results Review', 'Chronic Care Management', 'Specialist Referral'
];

// --- Sub-Components ---

const StatCard = ({ title, value, subtitle, icon: Icon, color }) => (
  <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-start gap-4">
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

// --- Main Page Component ---

const FollowUpManagement = () => {
  const [viewMode, setViewMode] = useState('list'); // 'list' | 'add'
  const [searchQuery, setSearchQuery] = useState('');

  const renderAddFollowUp = () => (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
      className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col"
    >
      <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Schedule Follow-up</h2>
          <p className="text-sm text-slate-500 mt-1">Set reminders and clinical objectives for the next visit.</p>
        </div>
        <button onClick={() => setViewMode('list')} className="p-2 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors text-slate-600 flex items-center gap-2 text-sm font-medium">
          <ArrowLeft size={16}/> Back
        </button>
      </div>

      <div className="p-8 flex-1 overflow-y-auto">
        <form className="max-w-2xl mx-auto space-y-8" onSubmit={(e) => { e.preventDefault(); setViewMode('list'); }}>
          
          {/* Patient Selection (Simplified) */}
          <div className="space-y-4">
            <label className="text-sm font-bold text-slate-800 uppercase tracking-wider">1. Select Patient</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input type="text" placeholder="Search patient by name or ID..." className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none text-sm" />
            </div>
          </div>

          {/* Follow-up Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-slate-700">Type of Follow-up *</label>
              <select className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm appearance-none cursor-pointer">
                {FOLLOWUP_TYPES.map(type => <option key={type}>{type}</option>)}
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-slate-700">Urgency / Priority *</label>
              <select className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm appearance-none cursor-pointer">
                <option>Normal</option>
                <option className="text-amber-600">Medium</option>
                <option className="text-rose-600 font-bold">High (Critical)</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-slate-700">Proposed Date *</label>
              <input type="date" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm" required />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-slate-700">Remind Patient Via</label>
              <div className="flex gap-2">
                <label className="flex-1 flex items-center justify-center gap-2 p-2.5 border border-slate-200 rounded-xl bg-slate-50 cursor-pointer hover:bg-indigo-50 hover:border-indigo-200 transition-colors">
                  <input type="checkbox" className="w-4 h-4 text-indigo-600" />
                  <span className="text-xs font-bold text-slate-600">WhatsApp/SMS</span>
                </label>
                <label className="flex-1 flex items-center justify-center gap-2 p-2.5 border border-slate-200 rounded-xl bg-slate-50 cursor-pointer hover:bg-indigo-50 hover:border-indigo-200 transition-colors">
                  <input type="checkbox" className="w-4 h-4 text-indigo-600" />
                  <span className="text-xs font-bold text-slate-600">Email</span>
                </label>
              </div>
            </div>
            <div className="md:col-span-2 space-y-1.5">
              <label className="text-sm font-semibold text-slate-700">Clinical Objective / Notes</label>
              <textarea rows="3" placeholder="e.g., Check wound healing, review lipid profile results, titrate dosage..." className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none text-sm resize-none"></textarea>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-100 flex justify-end gap-3">
            <button type="button" onClick={() => setViewMode('list')} className="px-5 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl text-sm font-medium hover:bg-slate-50 transition-colors">
              Cancel
            </button>
            <button className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-bold hover:bg-indigo-700 transition-colors shadow-md shadow-indigo-200 flex items-center gap-2">
              <CheckCircle2 size={18} /> Schedule Follow-up
            </button>
          </div>
        </form>
      </div>
    </motion.div>
  );

  const renderFollowUpList = () => (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        
        {/* Toolbar */}
        <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="relative w-full sm:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input 
              type="text" placeholder="Search by patient name..." 
              value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all text-sm"
            />
          </div>
          <div className="flex gap-2">
            <button className="p-2 border border-slate-200 rounded-lg text-slate-500 bg-white hover:bg-slate-50"><Filter size={18}/></button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-100">
              <tr>
                <th className="p-4 pl-6">Patient</th>
                <th className="p-4">Reason / Type</th>
                <th className="p-4">Date</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right pr-6">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {UPCOMING_FOLLOWUPS.filter(f => f.patient.toLowerCase().includes(searchQuery.toLowerCase())).map((f) => (
                <tr key={f.id} className="hover:bg-slate-50/80 transition-colors group">
                  <td className="p-4 pl-6">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center font-bold text-xs">
                        {f.patient.split(' ').map(n=>n[0]).join('')}
                      </div>
                      <div>
                        <p className="font-bold text-slate-900">{f.patient}</p>
                        <p className="text-[10px] text-slate-500 font-medium">{f.phone}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <FileText size={14} className="text-slate-400"/>
                      <span className="font-medium text-slate-700">{f.type}</span>
                    </div>
                  </td>
                  <td className="p-4 text-slate-600">
                    <div className="flex items-center gap-2">
                      <Calendar size={14} className="text-slate-400"/> {f.date}
                    </div>
                  </td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide border ${
                      f.status === 'Scheduled' ? 'bg-blue-50 text-blue-700 border-blue-200' : 
                      f.status === 'Due Today' ? 'bg-rose-50 text-rose-700 border-rose-200 animate-pulse' : 
                      'bg-amber-50 text-amber-700 border-amber-200'
                    }`}>
                      {f.status}
                    </span>
                  </td>
                  <td className="p-4 text-right pr-6">
                    <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg"><Phone size={16}/></button>
                      <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg"><Mail size={16}/></button>
                      <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg"><MoreHorizontal size={16}/></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Follow-up Management</h1>
          <p className="text-slate-500 text-sm mt-1">Ensure continuity of care by tracking and scheduling patient re-visits.</p>
        </div>
        {viewMode === 'list' && (
          <button 
            onClick={() => setViewMode('add')}
            className="px-5 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-bold hover:bg-indigo-700 transition-colors shadow-md shadow-indigo-200 flex items-center gap-2"
          >
            <CalendarClock size={18} /> Add Follow-up
          </button>
        )}
      </div>

      {/* KPI STATS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Due Today" value="3" subtitle="Requires action" icon={Clock} color="bg-rose-500" />
        <StatCard title="Upcoming (7 Days)" value="12" subtitle="Scheduled visits" icon={Calendar} color="bg-indigo-500" />
        <StatCard title="Completed" value="48" subtitle="Successfully followed up" icon={CheckCircle2} color="bg-emerald-500" />
        <StatCard title="Rescheduled" value="5" subtitle="Adjusted care plans" icon={RotateCcw} color="bg-amber-500" />
      </div>

      {/* DYNAMIC VIEW */}
      <AnimatePresence mode="wait">
        {viewMode === 'list' ? renderFollowUpList() : renderAddFollowUp()}
      </AnimatePresence>

    </div>
  );
};

export default FollowUpManagement;