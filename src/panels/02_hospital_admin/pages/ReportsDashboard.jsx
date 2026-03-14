import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FileText, Download, Filter, TrendingUp, 
  Users, Building2, Calendar, FileDown, 
  Activity, DollarSign, ArrowUpRight, ArrowDownRight,
  PieChart, BarChart3, CheckCircle2, Clock
} from 'lucide-react';

// --- Mock Data ---
const REPORTS_DATA = {
  financial: {
    stats: [
      { title: "YTD Revenue", value: "₹ 12.4Cr", trend: "+14.2%", isPositive: true, icon: DollarSign, color: "bg-emerald-500" },
      { title: "Total Expenses", value: "₹ 4.2Cr", trend: "+2.1%", isPositive: false, icon: TrendingUp, color: "bg-rose-500" },
      { title: "Pending Claims", value: "₹ 85L", trend: "-5.4%", isPositive: true, icon: Clock, color: "bg-amber-500" },
    ],
    chart: [
      { label: 'Q1', value: 80 }, { label: 'Q2', value: 95 }, 
      { label: 'Q3', value: 85 }, { label: 'Q4', value: 110 }
    ],
    documents: [
      { id: 'FIN-001', name: 'Q3 Annual Revenue Summary', date: 'Oct 15, 2024', size: '2.4 MB', type: 'PDF' },
      { id: 'FIN-002', name: 'September Tax & GST Audit', date: 'Oct 01, 2024', size: '1.8 MB', type: 'CSV' },
      { id: 'FIN-003', name: 'Department Expense Breakdown', date: 'Sep 28, 2024', size: '3.1 MB', type: 'PDF' },
    ]
  },
  patient: {
    stats: [
      { title: "Total Admissions", value: "8,492", trend: "+8.4%", isPositive: true, icon: Users, color: "bg-blue-500" },
      { title: "Avg. Length of Stay", value: "3.2 Days", trend: "-0.5%", isPositive: true, icon: Activity, color: "bg-indigo-500" },
      { title: "Patient Satisfaction", value: "4.8/5", trend: "+0.2", isPositive: true, icon: CheckCircle2, color: "bg-emerald-500" },
    ],
    chart: [
      { label: 'OPD', value: 120 }, { label: 'IPD', value: 45 }, 
      { label: 'Emergency', value: 25 }, { label: 'Surgery', value: 30 }
    ],
    documents: [
      { id: 'PAT-001', name: 'Monthly Admission Demographics', date: 'Oct 14, 2024', size: '4.2 MB', type: 'PDF' },
      { id: 'PAT-002', name: 'Discharge & Outcome Analysis', date: 'Oct 10, 2024', size: '1.5 MB', type: 'XLSX' },
      { id: 'PAT-003', name: 'Patient Feedback Survey Q3', date: 'Oct 05, 2024', size: '840 KB', type: 'PDF' },
    ]
  },
  department: {
    stats: [
      { title: "Top Department", value: "Cardiology", trend: "94% Score", isPositive: true, icon: Building2, color: "bg-purple-500" },
      { title: "Avg Bed Turnover", value: "12 Hours", trend: "-2 Hrs", isPositive: true, icon: Activity, color: "bg-blue-500" },
      { title: "Underperforming", value: "Orthopedics", trend: "Wait time ↑", isPositive: false, icon: Clock, color: "bg-amber-500" },
    ],
    chart: [
      { label: 'Cardio', value: 95 }, { label: 'Neuro', value: 88 }, 
      { label: 'Peds', value: 92 }, { label: 'Ortho', value: 75 }
    ],
    documents: [
      { id: 'DEP-001', name: 'Cardiology Q3 Performance', date: 'Oct 12, 2024', size: '3.5 MB', type: 'PDF' },
      { id: 'DEP-002', name: 'Resource Allocation Report', date: 'Oct 08, 2024', size: '2.1 MB', type: 'PDF' },
      { id: 'DEP-003', name: 'Staff Utilization Metrics', date: 'Oct 02, 2024', size: '1.9 MB', type: 'CSV' },
    ]
  }
};

const TABS = [
  { id: 'financial', label: 'Financial Reports', icon: DollarSign },
  { id: 'patient', label: 'Patient Reports', icon: Users },
  { id: 'department', label: 'Department Reports', icon: Building2 },
];

// --- Custom Components ---

const StatCard = ({ title, value, trend, isPositive, icon: Icon, color }) => (
  <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between">
    <div className="flex justify-between items-start mb-4">
      <div className={`p-3 rounded-xl ${color} bg-opacity-10 shrink-0`}>
        <Icon size={22} className={color.replace('bg-', 'text-')} />
      </div>
      <div className={`flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full ${isPositive ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'}`}>
        {isPositive ? <ArrowUpRight size={14}/> : <ArrowDownRight size={14}/>}
        {trend}
      </div>
    </div>
    <div>
      <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider mb-1">{title}</p>
      <h3 className="text-2xl font-bold text-slate-900">{value}</h3>
    </div>
  </div>
);

// Custom animated Bar Chart
const AnimatedBarChart = ({ data, colorClass }) => {
  const maxVal = Math.max(...data.map(d => d.value));
  
  return (
    <div className="w-full h-48 flex items-end justify-between gap-4 pt-6">
      {data.map((item, idx) => {
        const percentage = (item.value / maxVal) * 100;
        return (
          <div key={idx} className="flex flex-col items-center justify-end flex-1 h-full group">
            <div className="w-full bg-slate-50 rounded-t-xl relative overflow-hidden flex items-end justify-center h-full">
              <motion.div 
                initial={{ height: 0 }}
                animate={{ height: `${percentage}%` }}
                transition={{ duration: 0.8, delay: idx * 0.1, ease: "easeOut" }}
                className={`w-full rounded-t-xl ${colorClass} opacity-80 group-hover:opacity-100 transition-opacity`}
              >
                <div className="absolute top-2 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 text-white text-[10px] font-bold transition-opacity">
                  {item.value}
                </div>
              </motion.div>
            </div>
            <span className="text-xs font-bold text-slate-500 mt-3">{item.label}</span>
          </div>
        );
      })}
    </div>
  );
};

// --- Main Dashboard Component ---

const ReportsDashboard = () => {
  const [activeTab, setActiveTab] = useState('financial');

  const activeData = REPORTS_DATA[activeTab];

  // Helper to determine chart color based on active tab
  const getChartColor = () => {
    if (activeTab === 'financial') return 'bg-emerald-500';
    if (activeTab === 'patient') return 'bg-blue-500';
    return 'bg-purple-500';
  };

  const renderTabContent = () => (
    <motion.div
      key={activeTab}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.2 }}
      className="space-y-6"
    >
      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {activeData.stats.map((stat, idx) => (
          <StatCard key={idx} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Analytics Chart */}
        <div className="lg:col-span-1 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
              <BarChart3 size={20} className={getChartColor().replace('bg-', 'text-')}/> 
              Data Overview
            </h3>
          </div>
          <AnimatedBarChart data={activeData.chart} colorClass={getChartColor()} />
        </div>

        {/* Report Generation & Document List */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-100 shadow-sm flex flex-col overflow-hidden">
          
          <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
            <div>
              <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                <FileText size={20} className="text-indigo-500"/> Generated Reports
              </h3>
              <p className="text-sm text-slate-500 mt-0.5">Download or generate new reports for this category.</p>
            </div>
            <button className="px-5 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-medium hover:bg-indigo-700 transition-colors shadow-md shadow-indigo-200 flex items-center gap-2 w-full sm:w-auto justify-center">
              <Calendar size={18} /> Generate New Report
            </button>
          </div>

          <div className="p-0 overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-white text-slate-500 font-medium border-b border-slate-100">
                <tr>
                  <th className="p-4 pl-6">Report Name</th>
                  <th className="p-4">Generated On</th>
                  <th className="p-4">Size</th>
                  <th className="p-4 text-right pr-6">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {activeData.documents.map((doc) => (
                  <tr key={doc.id} className="hover:bg-slate-50 transition-colors group">
                    <td className="p-4 pl-6 flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${doc.type === 'PDF' ? 'bg-rose-50 text-rose-600' : 'bg-emerald-50 text-emerald-600'}`}>
                        <FileDown size={16} />
                      </div>
                      <div>
                        <p className="font-bold text-slate-800">{doc.name}</p>
                        <p className="text-xs text-slate-400 font-mono mt-0.5">{doc.id}</p>
                      </div>
                    </td>
                    <td className="p-4 text-slate-600">{doc.date}</td>
                    <td className="p-4 text-slate-600">
                      <span className="px-2 py-1 bg-slate-100 rounded text-xs font-bold text-slate-500">{doc.type}</span> • {doc.size}
                    </td>
                    <td className="p-4 text-right pr-6">
                      <button className="px-4 py-2 bg-slate-100 text-slate-700 hover:bg-indigo-50 hover:text-indigo-700 rounded-lg text-xs font-bold transition-colors inline-flex items-center gap-2">
                        <Download size={14}/> Download
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>
      </div>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">System Reports</h1>
          <p className="text-slate-500 text-sm mt-1">Generate, manage, and download hospital operational reports.</p>
        </div>
        <div className="flex gap-3 w-full md:w-auto">
          <button className="flex-1 md:flex-none px-4 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl text-sm font-medium hover:bg-slate-50 transition-colors shadow-sm flex items-center justify-center gap-2">
            <Filter size={18} /> Filters
          </button>
          <button className="flex-1 md:flex-none px-4 py-2.5 bg-slate-800 text-white rounded-xl text-sm font-medium hover:bg-slate-900 transition-colors shadow-md shadow-slate-300 flex items-center justify-center gap-2">
            <Download size={18} /> Export All (ZIP)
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
        {renderTabContent()}
      </AnimatePresence>

    </div>
  );
};

export default ReportsDashboard;