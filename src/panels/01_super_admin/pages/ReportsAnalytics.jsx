import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  TrendingUp, Users, Calendar as CalendarIcon, Award, 
  Download, Filter, DollarSign, Activity, 
  ArrowUpRight, ArrowDownRight, Building2, Stethoscope,
  PieChart, BarChart3
} from 'lucide-react';

// --- Mock Data ---
const MOCK_DATA = {
  revenue: {
    total: '$2.4M', trend: '+14.5%',
    breakdown: [
      { label: 'Consultations', value: 45 },
      { label: 'Surgeries', value: 30 },
      { label: 'Pharmacy', value: 15 },
      { label: 'Lab Tests', value: 10 },
    ],
    monthly: [
      { month: 'Jan', value: 120000 }, { month: 'Feb', value: 150000 },
      { month: 'Mar', value: 180000 }, { month: 'Apr', value: 140000 },
      { month: 'May', value: 210000 }, { month: 'Jun', value: 250000 },
    ]
  },
  patients: {
    total: '12,450', trend: '+5.2%',
    demographics: [
      { age: '0-18', percentage: 15 }, { age: '19-35', percentage: 25 },
      { age: '36-50', percentage: 30 }, { age: '51-65', percentage: 20 },
      { age: '65+', percentage: 10 },
    ]
  },
  appointments: {
    total: '8,240', trend: '+2.1%',
    status: { completed: 82, cancelled: 12, noShow: 6 },
    weekly: [
      { day: 'Mon', count: 140 }, { day: 'Tue', count: 180 },
      { day: 'Wed', count: 160 }, { day: 'Thu', count: 210 },
      { day: 'Fri', count: 190 }, { day: 'Sat', count: 90 },
      { day: 'Sun', count: 40 },
    ]
  },
  performance: {
    departments: [
      { name: 'Cardiology', score: 94, patients: 1240, revenue: '$450K' },
      { name: 'Emergency (ER)', score: 88, patients: 3100, revenue: '$820K' },
      { name: 'Pediatrics', score: 96, patients: 1850, revenue: '$310K' },
      { name: 'General Surgery', score: 91, patients: 890, revenue: '$620K' },
    ],
    staff: [
      { name: 'Dr. Sarah Jenkins', role: 'Senior Physician', rating: 4.9, cases: 342 },
      { name: 'Dr. Emily Carter', role: 'Surgeon', rating: 4.8, cases: 156 },
      { name: 'Michael Chen', role: 'Head Nurse', rating: 4.9, cases: 890 },
    ]
  }
};

const TABS = [
  { id: 'revenue', label: 'Financials', icon: DollarSign },
  { id: 'patients', label: 'Patient Analytics', icon: Users },
  { id: 'appointments', label: 'Operations', icon: CalendarIcon },
  { id: 'performance', label: 'Performance', icon: Award },
];

// --- Custom Mini-Components ---

const MetricCard = ({ title, value, trend, icon: Icon, colorClass }) => {
  const isPositive = trend.startsWith('+');
  return (
    <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between">
      <div className="flex justify-between items-start mb-4">
        <div className={`p-3 rounded-xl ${colorClass} bg-opacity-10`}>
          <Icon size={22} className={colorClass.replace('bg-', 'text-')} />
        </div>
        <div className={`flex items-center gap-1 text-sm font-semibold px-2 py-1 rounded-full ${isPositive ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}`}>
          {isPositive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
          {trend}
        </div>
      </div>
      <div>
        <p className="text-slate-500 text-sm font-medium mb-1">{title}</p>
        <h3 className="text-3xl font-bold text-slate-800">{value}</h3>
      </div>
    </div>
  );
};

// Custom animated Bar Chart using Framer Motion
const AnimatedBarChart = ({ data, dataKey, labelKey, color, height = "h-64" }) => {
  const maxVal = Math.max(...data.map(d => d[dataKey]));
  
  return (
    <div className={`w-full ${height} flex items-end justify-between gap-2 pt-6`}>
      {data.map((item, idx) => {
        const percentage = (item[dataKey] / maxVal) * 100;
        return (
          <div key={idx} className="flex flex-col items-center justify-end flex-1 h-full group">
            {/* Tooltip (Hover) */}
            <div className="opacity-0 group-hover:opacity-100 transition-opacity mb-2 bg-slate-800 text-white text-xs py-1 px-2 rounded font-medium whitespace-nowrap pointer-events-none">
              {item[dataKey].toLocaleString()}
            </div>
            {/* Bar */}
            <div className="w-full bg-slate-100 rounded-t-lg relative overflow-hidden flex items-end justify-center h-full">
              <motion.div 
                initial={{ height: 0 }}
                animate={{ height: `${percentage}%` }}
                transition={{ duration: 0.8, delay: idx * 0.1, ease: "easeOut" }}
                className={`w-full rounded-t-lg ${color} opacity-80 group-hover:opacity-100 transition-opacity`}
              />
            </div>
            {/* Label */}
            <span className="text-xs font-medium text-slate-500 mt-3">{item[labelKey]}</span>
          </div>
        );
      })}
    </div>
  );
};

// Custom animated Progress Bar
const ProgressBar = ({ label, percentage, color }) => (
  <div className="mb-4 last:mb-0">
    <div className="flex justify-between text-sm mb-1.5">
      <span className="font-medium text-slate-700">{label}</span>
      <span className="font-bold text-slate-900">{percentage}%</span>
    </div>
    <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
      <motion.div 
        initial={{ width: 0 }}
        animate={{ width: `${percentage}%` }}
        transition={{ duration: 1, ease: "easeOut" }}
        className={`h-full rounded-full ${color}`} 
      />
    </div>
  </div>
);

// --- Main Component ---

const ReportsAnalytics = () => {
  const [activeTab, setActiveTab] = useState('revenue');

  // --- Tab Renderers ---

  const renderRevenue = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <MetricCard title="Total Revenue (YTD)" value={MOCK_DATA.revenue.total} trend={MOCK_DATA.revenue.trend} icon={DollarSign} colorClass="bg-emerald-500" />
        <MetricCard title="Avg. Revenue / Patient" value="$192.50" trend="+2.4%" icon={TrendingUp} colorClass="bg-indigo-500" />
        <MetricCard title="Pending Claims" value="$340K" trend="-5.1%" icon={Activity} colorClass="bg-amber-500" />
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2"><BarChart3 size={20} className="text-indigo-500"/> Monthly Revenue Trend</h3>
          </div>
          <AnimatedBarChart data={MOCK_DATA.revenue.monthly} dataKey="value" labelKey="month" color="bg-emerald-500" />
        </div>
        
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2"><PieChart size={20} className="text-indigo-500"/> Revenue Sources</h3>
          </div>
          <div className="space-y-6 mt-8">
            {MOCK_DATA.revenue.breakdown.map((item, idx) => (
              <ProgressBar key={idx} label={item.label} percentage={item.value} color="bg-indigo-500" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderPatients = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <MetricCard title="Total Patients" value={MOCK_DATA.patients.total} trend={MOCK_DATA.patients.trend} icon={Users} colorClass="bg-blue-500" />
        <MetricCard title="New Admissions" value="1,842" trend="+12.4%" icon={TrendingUp} colorClass="bg-emerald-500" />
        <MetricCard title="Avg. Length of Stay" value="3.2 Days" trend="-0.5%" icon={Activity} colorClass="bg-indigo-500" />
      </div>

      <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2"><BarChart3 size={20} className="text-blue-500"/> Patient Age Demographics</h3>
        </div>
        <AnimatedBarChart data={MOCK_DATA.patients.demographics} dataKey="percentage" labelKey="age" color="bg-blue-500" height="h-72" />
      </div>
    </div>
  );

  const renderAppointments = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <MetricCard title="Total Appointments" value={MOCK_DATA.appointments.total} trend={MOCK_DATA.appointments.trend} icon={CalendarIcon} colorClass="bg-purple-500" />
        <MetricCard title="Completion Rate" value="82%" trend="+4.1%" icon={TrendingUp} colorClass="bg-emerald-500" />
        <MetricCard title="No-Show Rate" value="6%" trend="-1.2%" icon={Activity} colorClass="bg-emerald-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
         <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-slate-800">Weekly Appointment Volume</h3>
          </div>
          <AnimatedBarChart data={MOCK_DATA.appointments.weekly} dataKey="count" labelKey="day" color="bg-purple-500" />
        </div>
        
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-center">
          <h3 className="text-lg font-bold text-slate-800 mb-8">Status Breakdown</h3>
          <ProgressBar label="Completed successfully" percentage={MOCK_DATA.appointments.status.completed} color="bg-emerald-500" />
          <ProgressBar label="Cancelled by patient" percentage={MOCK_DATA.appointments.status.cancelled} color="bg-amber-500" />
          <ProgressBar label="No-shows" percentage={MOCK_DATA.appointments.status.noShow} color="bg-red-500" />
        </div>
      </div>
    </div>
  );

  const renderPerformance = () => (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      
      {/* Department Performance */}
      <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2"><Building2 size={20} className="text-indigo-500"/> Department Efficiency</h3>
          <button className="text-sm font-medium text-indigo-600 hover:text-indigo-800">View All</button>
        </div>
        
        <div className="divide-y divide-slate-50 flex-1">
          {MOCK_DATA.performance.departments.map((dept, idx) => (
            <div key={idx} className="py-4 first:pt-0 last:pb-0 flex items-center justify-between">
              <div>
                <h4 className="font-semibold text-slate-800 text-sm">{dept.name}</h4>
                <p className="text-xs text-slate-500 mt-0.5">{dept.patients} Patients • {dept.revenue}</p>
              </div>
              <div className="text-right">
                <div className="text-xl font-extrabold text-slate-900">{dept.score}</div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Score</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Staff Performance */}
      <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2"><Stethoscope size={20} className="text-emerald-500"/> Top Performing Staff</h3>
          <button className="text-sm font-medium text-indigo-600 hover:text-indigo-800">Full Roster</button>
        </div>
        
        <div className="divide-y divide-slate-50 flex-1">
          {MOCK_DATA.performance.staff.map((staff, idx) => (
            <div key={idx} className="py-4 first:pt-0 last:pb-0 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 font-bold text-sm">
                  {staff.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                </div>
                <div>
                  <h4 className="font-semibold text-slate-800 text-sm">{staff.name}</h4>
                  <p className="text-xs text-slate-500 mt-0.5">{staff.role}</p>
                </div>
              </div>
              <div className="text-right flex flex-col items-end">
                <div className="flex items-center gap-1 text-amber-500 font-bold">
                  ★ {staff.rating}
                </div>
                <p className="text-[10px] font-medium text-slate-500 mt-0.5">{staff.cases} Cases</p>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Reports & Analytics</h1>
          <p className="text-slate-500 text-sm mt-1">Comprehensive insights into hospital operations and financial health.</p>
        </div>
        <div className="flex gap-3 w-full md:w-auto">
          <button className="flex-1 md:flex-none px-4 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl text-sm font-medium hover:bg-slate-50 transition-colors shadow-sm flex items-center justify-center gap-2">
            <Filter size={18} /> Filters
          </button>
          <button className="flex-1 md:flex-none px-4 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-medium hover:bg-indigo-700 transition-colors shadow-md shadow-indigo-200 flex items-center justify-center gap-2">
            <Download size={18} /> Export PDF
          </button>
        </div>
      </div>

      {/* NAVIGATION TABS */}
      <div className="flex bg-slate-200/50 p-1.5 rounded-2xl w-full overflow-x-auto custom-scrollbar mb-8">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold transition-all whitespace-nowrap flex-1 justify-center ${
                isActive 
                  ? 'bg-white text-indigo-600 shadow-sm ring-1 ring-slate-900/5' 
                  : 'text-slate-500 hover:text-slate-700 hover:bg-slate-200/50'
              }`}
            >
              <Icon size={18} /> {tab.label}
            </button>
          );
        })}
      </div>

      {/* DYNAMIC CONTENT AREA */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.25 }}
        >
          {activeTab === 'revenue' && renderRevenue()}
          {activeTab === 'patients' && renderPatients()}
          {activeTab === 'appointments' && renderAppointments()}
          {activeTab === 'performance' && renderPerformance()}
        </motion.div>
      </AnimatePresence>

    </div>
  );
};

export default ReportsAnalytics;