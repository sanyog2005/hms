import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, UserPlus, DollarSign, Calendar, 
  BedDouble, Bell, AlertTriangle, Info, 
  Activity, ArrowUpRight, ArrowDownRight,
  Stethoscope, Clock, ShieldAlert
} from 'lucide-react';

// --- Mock Data ---
const SYSTEM_STATS = {
  patients: { total: 24592, newToday: 145, trend: '+12%', trendUp: true },
  staff: { total: 1248, onShift: 412, trend: '+2%', trendUp: true },
  revenue: { total: '$1.42M', mtd: '$845K', trend: '+8.4%', trendUp: true },
  appointments: { today: 482, pending: 124, trend: '-3%', trendUp: false },
  beds: { total: 850, occupied: 680, maintenance: 45, available: 125 }
};

const SYSTEM_ALERTS = [
  { id: 1, type: 'critical', title: 'ICU Capacity Alert', message: 'ICU Ward B is operating at 98% capacity.', time: '10m ago' },
  { id: 2, type: 'warning', title: 'Low Blood Stock', message: 'O-Negative blood reserves are below threshold.', time: '1h ago' },
  { id: 3, type: 'info', title: 'System Update', message: 'Scheduled HIS maintenance at 02:00 AM.', time: '3h ago' },
  { id: 4, type: 'warning', title: 'Staff Shortage', message: 'ER short by 2 triage nurses for night shift.', time: '4h ago' },
];

// --- Sub-Components ---

const StatCard = ({ title, mainValue, subValue, icon: Icon, color, trend, trendUp, delay }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4, delay }}
    className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between"
  >
    <div className="flex justify-between items-start mb-4">
      <div className={`p-3 rounded-xl ${color} bg-opacity-10`}>
        <Icon size={22} className={color.replace('bg-', 'text-')} />
      </div>
      <div className={`flex items-center gap-1 text-sm font-semibold px-2 py-1 rounded-full ${trendUp ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}`}>
        {trendUp ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
        {trend}
      </div>
    </div>
    <div>
      <p className="text-slate-500 text-sm font-medium mb-1">{title}</p>
      <div className="flex items-baseline gap-2">
        <h3 className="text-3xl font-bold text-slate-800">{mainValue}</h3>
        <span className="text-slate-400 text-sm">{subValue}</span>
      </div>
    </div>
  </motion.div>
);

const AlertItem = ({ alert }) => {
  const config = {
    critical: { icon: ShieldAlert, color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-100' },
    warning: { icon: AlertTriangle, color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-100' },
    info: { icon: Info, color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-100' },
  };
  const { icon: Icon, color, bg, border } = config[alert.type];

  return (
    <div className={`p-4 rounded-xl border ${border} ${bg} flex gap-4 items-start transition-all hover:shadow-md`}>
      <div className={`p-2 rounded-lg bg-white ${color} shadow-sm`}>
        <Icon size={18} />
      </div>
      <div className="flex-1">
        <div className="flex justify-between items-center mb-1">
          <h4 className={`text-sm font-bold ${color.replace('text-', 'text-slate-800')}`}>{alert.title}</h4>
          <span className="text-xs font-medium text-slate-400 flex items-center gap-1">
            <Clock size={12} /> {alert.time}
          </span>
        </div>
        <p className="text-sm text-slate-600">{alert.message}</p>
      </div>
    </div>
  );
};

// --- Main Dashboard Component ---

const SystemDashboard = () => {
  const occupancyRate = Math.round((SYSTEM_STATS.beds.occupied / SYSTEM_STATS.beds.total) * 100);

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">System Overview</h1>
          <p className="text-slate-500 text-sm mt-1">Real-time metrics and hospital operations dashboard.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white border border-slate-200 text-slate-600 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors flex items-center gap-2 shadow-sm">
            <Calendar size={16} /> Filter Date
          </button>
          <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors shadow-md shadow-indigo-200">
            Generate Report
          </button>
        </div>
      </div>

      {/* TOP STATS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard 
          title="Total Patients" mainValue={SYSTEM_STATS.patients.total.toLocaleString()} subValue={`+${SYSTEM_STATS.patients.newToday} today`}
          icon={Users} color="bg-blue-500" trend={SYSTEM_STATS.patients.trend} trendUp={SYSTEM_STATS.patients.trendUp} delay={0.1} 
        />
        <StatCard 
          title="Total Staff" mainValue={SYSTEM_STATS.staff.total.toLocaleString()} subValue={`${SYSTEM_STATS.staff.onShift} on shift`}
          icon={Stethoscope} color="bg-indigo-500" trend={SYSTEM_STATS.staff.trend} trendUp={SYSTEM_STATS.staff.trendUp} delay={0.2} 
        />
        <StatCard 
          title="Appointments Today" mainValue={SYSTEM_STATS.appointments.today} subValue={`${SYSTEM_STATS.appointments.pending} pending`}
          icon={Activity} color="bg-amber-500" trend={SYSTEM_STATS.appointments.trend} trendUp={SYSTEM_STATS.appointments.trendUp} delay={0.3} 
        />
        <StatCard 
          title="Revenue Overview" mainValue={SYSTEM_STATS.revenue.total} subValue={`${SYSTEM_STATS.revenue.mtd} MTD`}
          icon={DollarSign} color="bg-emerald-500" trend={SYSTEM_STATS.revenue.trend} trendUp={SYSTEM_STATS.revenue.trendUp} delay={0.4} 
        />
      </div>

      {/* MIDDLE SECTION - CHARTS & ALERTS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* LEFT PANEL: BED OCCUPANCY */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.5 }}
          className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col"
        >
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                <BedDouble size={20} className="text-indigo-500" /> Bed Occupancy Live
              </h2>
              <p className="text-sm text-slate-500">Current utilization across all wards</p>
            </div>
            <div className="text-right">
              <span className="text-3xl font-extrabold text-slate-800">{occupancyRate}%</span>
              <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Overall Rate</p>
            </div>
          </div>

          {/* Visual Bar */}
          <div className="relative h-12 w-full bg-slate-100 rounded-xl overflow-hidden mb-6 flex">
            <motion.div 
              initial={{ width: 0 }} animate={{ width: `${(SYSTEM_STATS.beds.occupied / SYSTEM_STATS.beds.total) * 100}%` }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="h-full bg-indigo-500 flex items-center justify-center text-white text-xs font-bold"
            >
            </motion.div>
            <motion.div 
              initial={{ width: 0 }} animate={{ width: `${(SYSTEM_STATS.beds.maintenance / SYSTEM_STATS.beds.total) * 100}%` }}
              transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
              className="h-full bg-amber-400"
            ></motion.div>
            <div className="flex-1 bg-emerald-100"></div>
          </div>

          {/* Legend / Stats */}
          <div className="grid grid-cols-3 gap-4 mt-auto">
            <div className="p-4 rounded-xl border border-slate-100 bg-slate-50">
              <p className="text-slate-500 text-xs font-semibold uppercase mb-1 flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-indigo-500"></span> Occupied</p>
              <p className="text-xl font-bold text-slate-800">{SYSTEM_STATS.beds.occupied}</p>
            </div>
            <div className="p-4 rounded-xl border border-slate-100 bg-slate-50">
              <p className="text-slate-500 text-xs font-semibold uppercase mb-1 flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-400"></span> Available</p>
              <p className="text-xl font-bold text-slate-800">{SYSTEM_STATS.beds.available}</p>
            </div>
            <div className="p-4 rounded-xl border border-slate-100 bg-slate-50">
              <p className="text-slate-500 text-xs font-semibold uppercase mb-1 flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-amber-400"></span> Maintenance</p>
              <p className="text-xl font-bold text-slate-800">{SYSTEM_STATS.beds.maintenance}</p>
            </div>
          </div>
        </motion.div>

        {/* RIGHT PANEL: SYSTEM ALERTS */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.6 }}
          className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col h-[400px]"
        >
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
              <Bell size={20} className="text-red-500" /> System Alerts
            </h2>
            <span className="bg-red-100 text-red-600 text-xs font-bold px-2.5 py-1 rounded-full">
              {SYSTEM_ALERTS.length} New
            </span>
          </div>
          
          <div className="flex-1 overflow-y-auto pr-2 space-y-3 custom-scrollbar">
            <AnimatePresence>
              {SYSTEM_ALERTS.map((alert, index) => (
                <motion.div
                  key={alert.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7 + (index * 0.1) }}
                >
                  <AlertItem alert={alert} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
          
          <button className="w-full mt-4 py-2 text-sm font-semibold text-indigo-600 bg-indigo-50 rounded-lg hover:bg-indigo-100 transition-colors">
            View All Notifications
          </button>
        </motion.div>

      </div>
    </div>
  );
};

export default SystemDashboard;