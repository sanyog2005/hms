import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, DollarSign, BedDouble, Activity, 
  TrendingUp, TrendingDown, Calendar, 
  Search, Bell, Plus, Clock, FileText,
  CheckCircle, AlertCircle, CreditCard
} from 'lucide-react';

// --- Mock Data ---
const KPIData = [
  { 
    title: "Today's Appointments", 
    value: "142", 
    trend: "+12%", 
    isPositive: true, 
    icon: Calendar, 
    color: "bg-blue-500", 
    lightColor: "bg-blue-50 text-blue-600" 
  },
  { 
    title: "New Patients", 
    value: "38", 
    trend: "+5.4%", 
    isPositive: true, 
    icon: Users, 
    color: "bg-emerald-500", 
    lightColor: "bg-emerald-50 text-emerald-600" 
  },
  { 
    title: "Available Beds", 
    value: "16", 
    trend: "-2", 
    isPositive: false, 
    icon: BedDouble, 
    color: "bg-purple-500", 
    lightColor: "bg-purple-50 text-purple-600" 
  },
  { 
    title: "Pending Billing", 
    value: "₹ 1.2L", 
    trend: "-8%", 
    isPositive: true, // Less pending is good
    icon: CreditCard, 
    color: "bg-orange-500", 
    lightColor: "bg-orange-50 text-orange-600" 
  },
];

const dailyAppointments = [
  { time: "09:00 AM", patient: "Rajesh Kumar", doctor: "Dr. Ananya Sharma", type: "Follow-up", status: "Completed" },
  { time: "09:30 AM", patient: "Smriti Irani", doctor: "Dr. Rahul Verma", type: "Consultation", status: "In Progress" },
  { time: "10:15 AM", patient: "Amit Patel", doctor: "Dr. Priya Singh", type: "Vaccination", status: "Waiting" },
  { time: "11:00 AM", patient: "Sneha Desai", doctor: "Dr. Vikram Das", type: "Post-Op", status: "Scheduled" },
  { time: "11:30 AM", patient: "Karan Johar", doctor: "Dr. Ananya Sharma", type: "Consultation", status: "Scheduled" },
];

const patientStats = [
  { label: "Outpatient (OPD)", count: 320, total: 500, color: "bg-blue-500" },
  { label: "Inpatient (IPD)", count: 145, total: 200, color: "bg-emerald-500" },
  { label: "Emergency", count: 28, total: 50, color: "bg-rose-500" },
  { label: "Discharged Today", count: 42, total: 100, color: "bg-purple-500" },
];

// --- Sub-Components ---

const StatCard = ({ item, index }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.1 }}
    whileHover={{ y: -5 }}
    className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 relative overflow-hidden group"
  >
    <div className="flex justify-between items-start">
      <div>
        <p className="text-gray-500 text-sm font-medium">{item.title}</p>
        <h3 className="text-3xl font-bold text-gray-800 mt-2">{item.value}</h3>
        <div className="flex items-center mt-2 gap-2">
          <span className={`text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1 ${item.isPositive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
            {item.isPositive ? <TrendingUp size={12}/> : <TrendingDown size={12}/>}
            {item.trend}
          </span>
          <span className="text-xs text-gray-400">vs yesterday</span>
        </div>
      </div>
      <div className={`p-3 rounded-xl ${item.lightColor}`}>
        <item.icon size={24} />
      </div>
    </div>
    <div className={`absolute -right-6 -bottom-6 w-24 h-24 rounded-full opacity-10 group-hover:scale-125 transition-transform duration-500 ${item.color}`} />
  </motion.div>
);

const BillingChart = () => {
  const data = [30, 50, 45, 75, 60, 95, 80];
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  return (
    <div className="flex items-end justify-between h-56 gap-4 mt-6">
      {data.map((h, i) => (
        <div key={i} className="flex flex-col items-center gap-2 w-full group">
          <div className="relative w-full h-full flex items-end bg-gray-50 rounded-lg overflow-hidden">
            <motion.div 
              initial={{ height: 0 }}
              animate={{ height: `${h}%` }}
              transition={{ duration: 1, delay: i * 0.1 }}
              className="w-full bg-emerald-500 rounded-t-lg group-hover:bg-emerald-600 transition-colors relative"
            >
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                ₹{h}k
              </div>
            </motion.div>
          </div>
          <span className="text-xs text-gray-400 font-medium">{days[i]}</span>
        </div>
      ))}
    </div>
  );
};

// --- Main Page Component ---

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('Overview');

  return (
    <div className="min-h-screen bg-slate-50/50 p-6 font-sans text-slate-800">
      
      {/* --- HEADER --- */}
      <header className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Operations Dashboard</h1>
          <p className="text-slate-500 text-sm mt-1">Real-time overview of appointments, patients, and billing.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative hidden md:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search ID, name..." 
              className="pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all shadow-sm"
            />
          </div>
          <button className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 text-gray-600 shadow-sm relative">
            <Bell size={20} />
            <span className="absolute top-1.5 right-2 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
          </button>
          <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all active:scale-95">
            <Plus size={18} /> <span className="hidden sm:inline">Book Appt</span>
          </button>
        </div>
      </header>

      {/* --- KPI SECTION --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {KPIData.map((item, index) => (
          <StatCard key={index} item={item} index={index} />
        ))}
      </div>

      {/* --- MIDDLE SECTION: Billing & Beds --- */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        
        {/* Billing Overview Chart */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-gray-100"
        >
          <div className="flex justify-between items-center mb-4">
            <div>
              <h3 className="font-bold text-lg text-gray-800">Billing Overview</h3>
              <p className="text-xs text-gray-400">Last 7 days revenue collection</p>
            </div>
            <button className="text-sm text-emerald-600 font-medium hover:underline flex items-center gap-1 bg-emerald-50 px-3 py-1.5 rounded-lg">
              <FileText size={16}/> Export Report
            </button>
          </div>
          <BillingChart />
        </motion.div>

        {/* Bed Availability */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col"
        >
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-lg text-gray-800">Bed Availability</h3>
            <span className="bg-purple-100 text-purple-700 text-xs px-2 py-1 rounded font-bold">Live</span>
          </div>
          
          <div className="space-y-6 flex-1">
            {[
              { label: "General Ward", available: 12, total: 50, color: "bg-blue-500" },
              { label: "Private Rooms", available: 3, total: 20, color: "bg-emerald-500" },
              { label: "ICU / Emergency", available: 1, total: 10, color: "bg-rose-500" },
            ].map((bed, i) => (
              <div key={i}>
                <div className="flex justify-between text-sm mb-2">
                  <span className="font-medium text-gray-600">{bed.label}</span>
                  <span className="font-bold text-gray-800">{bed.available} / {bed.total}</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${(bed.available / bed.total) * 100}%` }}
                    transition={{ duration: 1, delay: 0.6 + (i * 0.1) }}
                    className={`h-full rounded-full ${bed.color}`} 
                  />
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-6 p-4 bg-gray-50 rounded-xl border border-gray-100 flex items-center gap-3">
             <div className="p-2 bg-yellow-100 text-yellow-600 rounded-lg">
               <AlertCircle size={18} />
             </div>
             <div>
               <p className="text-xs font-bold text-gray-800">ICU Capacity Warning</p>
               <p className="text-[10px] text-gray-500">Only 1 bed remaining.</p>
             </div>
          </div>
        </motion.div>
      </div>

      {/* --- BOTTOM SECTION: Appointments & Patient Stats --- */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Daily Appointments Table */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
        >
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-lg text-gray-800">Today's Appointments</h3>
            <button className="text-sm text-blue-600 font-medium hover:underline">View Schedule</button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-gray-50 text-gray-500 font-medium border-b border-gray-100">
                <tr>
                  <th className="p-3 pl-4 rounded-tl-lg">Time</th>
                  <th className="p-3">Patient Name</th>
                  <th className="p-3">Doctor</th>
                  <th className="p-3">Type</th>
                  <th className="p-3 rounded-tr-lg">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {dailyAppointments.map((appt, i) => (
                  <tr key={i} className="group hover:bg-blue-50/50 transition-colors">
                    <td className="p-3 pl-4 font-medium text-gray-600 flex items-center gap-2">
                      <Clock size={14} className="text-gray-400" /> {appt.time}
                    </td>
                    <td className="p-3 font-semibold text-gray-800">{appt.patient}</td>
                    <td className="p-3 text-gray-600">{appt.doctor}</td>
                    <td className="p-3 text-gray-500">{appt.type}</td>
                    <td className="p-3">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide flex items-center gap-1 w-max ${
                        appt.status === 'Completed' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                        appt.status === 'In Progress' ? 'bg-blue-50 text-blue-700 border border-blue-200' : 
                        appt.status === 'Waiting' ? 'bg-orange-50 text-orange-700 border border-orange-200' :
                        'bg-gray-50 text-gray-600 border border-gray-200'
                      }`}>
                        {appt.status === 'Completed' && <CheckCircle size={10}/>}
                        {appt.status === 'In Progress' && <Activity size={10}/>}
                        {appt.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Patient Statistics Breakdown */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.7 }}
          className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col"
        >
          <h3 className="font-bold text-lg text-gray-800 mb-6">Patient Statistics</h3>
          <div className="space-y-6 flex-1">
            {patientStats.map((stat, i) => (
              <div key={i}>
                <div className="flex justify-between text-sm mb-2">
                  <span className="font-medium text-gray-600">{stat.label}</span>
                  <div className="text-right">
                    <span className="font-bold text-gray-800">{stat.count}</span>
                    <span className="text-xs text-gray-400 ml-1">avg. {stat.total}</span>
                  </div>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${(stat.count / stat.total) * 100}%` }}
                    transition={{ duration: 1, delay: 0.8 + (i * 0.1) }}
                    className={`h-full rounded-full ${stat.color}`} 
                  />
                </div>
              </div>
            ))}
          </div>
          
          <button className="w-full mt-6 py-2.5 border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors flex justify-center items-center gap-2">
             <Users size={16} /> View Full Patient Roster
          </button>
        </motion.div>

      </div>
    </div>
  );
};

export default AdminDashboard;