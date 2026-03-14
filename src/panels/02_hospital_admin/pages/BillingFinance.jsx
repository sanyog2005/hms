import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  DollarSign, CreditCard, Clock, FileText, 
  TrendingUp, Activity, Search, Filter, 
  Download, Plus, CheckCircle2, AlertCircle, 
  ArrowUpRight, ShieldCheck, Banknote, Mail
} from 'lucide-react';

// --- Mock Data ---
const FINANCE_STATS = {
  totalRevenue: { value: '₹ 24.5L', trend: '+12.5%', isPositive: true },
  collectedMonth: { value: '₹ 8.2L', trend: '+5.4%', isPositive: true },
  pendingAmount: { value: '₹ 3.4L', trend: '-2.1%', isPositive: true }, // Negative pending is good
  overdueAmount: { value: '₹ 1.1L', trend: '+1.5%', isPositive: false },
};

const INVOICES = [
  // Paid
  { id: 'INV-2024-8091', patient: 'Rajesh Kumar', date: 'Oct 12, 2024', dueDate: 'Oct 12, 2024', amount: '₹ 12,500', method: 'Credit Card', status: 'Paid', type: 'Consultation + Lab' },
  { id: 'INV-2024-8092', patient: 'Smriti Irani', date: 'Oct 11, 2024', dueDate: 'Oct 11, 2024', amount: '₹ 45,000', method: 'Insurance (HDFC)', status: 'Paid', type: 'Surgery' },
  { id: 'INV-2024-8093', patient: 'Amit Patel', date: 'Oct 10, 2024', dueDate: 'Oct 10, 2024', amount: '₹ 1,500', method: 'UPI / Cash', status: 'Paid', type: 'Pharmacy' },
  // Pending
  { id: 'INV-2024-8094', patient: 'Neha Sharma', date: 'Oct 14, 2024', dueDate: 'Oct 21, 2024', amount: '₹ 8,200', method: 'Pending', status: 'Pending', type: 'Consultation + Scan' },
  { id: 'INV-2024-8095', patient: 'Vikram Singh', date: 'Oct 15, 2024', dueDate: 'Oct 22, 2024', amount: '₹ 1,25,000', method: 'Pending Insurance', status: 'Pending', type: 'ICU + Surgery' },
  // Overdue
  { id: 'INV-2024-8080', patient: 'John Doe', date: 'Sep 25, 2024', dueDate: 'Oct 02, 2024', amount: '₹ 14,000', method: 'Unpaid', status: 'Overdue', type: 'Emergency' },
];

const REVENUE_DATA = [
  { month: 'May', value: 45 }, { month: 'Jun', value: 55 }, 
  { month: 'Jul', value: 40 }, { month: 'Aug', value: 65 }, 
  { month: 'Sep', value: 85 }, { month: 'Oct', value: 75 }
];

const TABS = [
  { id: 'overview', label: 'Financial Overview', icon: Activity },
  { id: 'records', label: 'Payment Records', icon: ShieldCheck },
  { id: 'pending', label: 'Pending & Overdue', icon: Clock },
];

// --- Sub-Components ---

const StatCard = ({ title, value, trend, isPositive, icon: Icon, color }) => (
  <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between transition-all hover:shadow-md">
    <div className="flex justify-between items-start mb-4">
      <div className={`p-3 rounded-xl ${color} bg-opacity-10 shrink-0`}>
        <Icon size={22} className={color.replace('bg-', 'text-')} />
      </div>
      <div className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full ${isPositive ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}`}>
        {trend}
      </div>
    </div>
    <div>
      <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider mb-1">{title}</p>
      <h3 className="text-3xl font-bold text-slate-900">{value}</h3>
    </div>
  </div>
);

const StatusBadge = ({ status }) => {
  const isPaid = status === 'Paid';
  const isPending = status === 'Pending';
  
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide border
      ${isPaid ? 'bg-emerald-50 text-emerald-600 border-emerald-200' : 
        isPending ? 'bg-amber-50 text-amber-600 border-amber-200' : 
        'bg-rose-50 text-rose-600 border-rose-200'}
    `}>
      {isPaid ? <CheckCircle2 size={12}/> : isPending ? <Clock size={12}/> : <AlertCircle size={12}/>}
      {status}
    </span>
  );
};

// --- Main Component ---

const BillingFinance = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [searchQuery, setSearchQuery] = useState('');

  // Derived Data
  const paidInvoices = INVOICES.filter(inv => inv.status === 'Paid');
  const pendingInvoices = INVOICES.filter(inv => inv.status === 'Pending' || inv.status === 'Overdue');

  const filterData = (data) => data.filter(inv => 
    inv.patient.toLowerCase().includes(searchQuery.toLowerCase()) || 
    inv.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // --- Renderers ---

  const renderOverview = () => (
    <motion.div key="overview" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Revenue Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
              <TrendingUp size={20} className="text-indigo-500"/> 6-Month Revenue Trend
            </h3>
            <span className="text-xs font-bold bg-slate-100 text-slate-600 px-3 py-1 rounded-full">2024</span>
          </div>
          
          <div className="flex items-end justify-between h-56 gap-2 mt-8">
            {REVENUE_DATA.map((d, i) => (
              <div key={i} className="flex flex-col items-center flex-1 group">
                <div className="w-full bg-slate-50 rounded-t-lg h-full flex items-end justify-center relative overflow-hidden">
                  <motion.div 
                    initial={{ height: 0 }} animate={{ height: `${d.value}%` }} transition={{ duration: 1, delay: i * 0.1 }}
                    className="w-full bg-indigo-500 rounded-t-lg opacity-80 group-hover:opacity-100 transition-opacity"
                  />
                  <div className="absolute top-2 opacity-0 group-hover:opacity-100 text-[10px] font-bold text-white transition-opacity">
                    {d.value}L
                  </div>
                </div>
                <span className="text-xs font-medium text-slate-500 mt-3">{d.month}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Collection Breakdown */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Revenue Breakdown</h3>
          
          <div className="space-y-6 flex-1 flex flex-col justify-center">
            <div>
              <div className="flex justify-between text-sm mb-1.5">
                <span className="font-semibold text-slate-700 flex items-center gap-2"><ShieldCheck size={14} className="text-emerald-500"/> Insurance Claims</span>
                <span className="font-bold text-slate-900">65%</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2.5"><div className="bg-emerald-500 h-2.5 rounded-full" style={{width: '65%'}}></div></div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-1.5">
                <span className="font-semibold text-slate-700 flex items-center gap-2"><CreditCard size={14} className="text-blue-500"/> Direct Payments (Card/UPI)</span>
                <span className="font-bold text-slate-900">25%</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2.5"><div className="bg-blue-500 h-2.5 rounded-full" style={{width: '25%'}}></div></div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-1.5">
                <span className="font-semibold text-slate-700 flex items-center gap-2"><Banknote size={14} className="text-amber-500"/> Cash</span>
                <span className="font-bold text-slate-900">10%</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2.5"><div className="bg-amber-500 h-2.5 rounded-full" style={{width: '10%'}}></div></div>
            </div>
          </div>
        </div>

      </div>
    </motion.div>
  );

  const renderTable = (data, isPendingView) => (
    <motion.div key={isPendingView ? 'pending' : 'records'} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
      
      <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <input 
            type="text" placeholder="Search Invoice ID or Patient..." 
            value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all text-sm shadow-sm"
          />
        </div>
        <button className="px-4 py-2 bg-white border border-slate-200 text-slate-600 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors shadow-sm flex items-center gap-2">
          <Filter size={16} /> Filter
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-100">
            <tr>
              <th className="p-4">Invoice ID</th>
              <th className="p-4">Patient & Details</th>
              <th className="p-4">Amount</th>
              <th className="p-4">{isPendingView ? 'Due Date' : 'Paid On'}</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filterData(data).map((inv) => (
              <tr key={inv.id} className="hover:bg-slate-50/80 transition-colors group">
                <td className="p-4 font-mono text-xs font-bold text-slate-600">{inv.id}</td>
                <td className="p-4 flex flex-col">
                  <span className="font-bold text-slate-900">{inv.patient}</span>
                  <span className="text-xs text-slate-500 flex items-center gap-1 mt-0.5"><FileText size={12}/> {inv.type}</span>
                </td>
                <td className="p-4 font-bold text-slate-800">{inv.amount}</td>
                <td className="p-4 text-slate-600">{isPendingView ? inv.dueDate : inv.date}</td>
                <td className="p-4"><StatusBadge status={inv.status} /></td>
                <td className="p-4 text-right">
                  {isPendingView ? (
                    <div className="flex justify-end gap-2">
                      <button className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors tooltip" title="Send Reminder">
                        <Mail size={16}/>
                      </button>
                      <button className="px-3 py-1.5 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 rounded-lg text-xs font-bold transition-colors">
                        Process
                      </button>
                    </div>
                  ) : (
                    <button className="px-3 py-1.5 bg-slate-100 text-slate-600 hover:bg-slate-200 rounded-lg text-xs font-bold transition-colors flex items-center gap-1.5 ml-auto">
                      <Download size={14}/> Receipt
                    </button>
                  )}
                </td>
              </tr>
            ))}
            {filterData(data).length === 0 && (
              <tr>
                <td colSpan="6" className="p-8 text-center text-slate-500">
                  <div className="flex flex-col items-center justify-center">
                    <Search size={24} className="text-slate-300 mb-2"/>
                    <p>No invoices found matching your criteria.</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Billing & Finance</h1>
          <p className="text-slate-500 text-sm mt-1">Manage revenue, track patient payments, and process pending invoices.</p>
        </div>
        <div className="flex gap-3 w-full md:w-auto">
          <button className="flex-1 md:flex-none px-4 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl text-sm font-medium hover:bg-slate-50 transition-colors shadow-sm flex items-center justify-center gap-2">
            <Download size={18} /> Export
          </button>
          <button className="flex-1 md:flex-none px-4 py-2.5 bg-emerald-600 text-white rounded-xl text-sm font-medium hover:bg-emerald-700 transition-colors shadow-md shadow-emerald-200 flex items-center justify-center gap-2">
            <Plus size={18} /> Create Invoice
          </button>
        </div>
      </div>

      {/* KPI STATS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Total Revenue (YTD)" value={FINANCE_STATS.totalRevenue.value} trend={FINANCE_STATS.totalRevenue.trend} isPositive={FINANCE_STATS.totalRevenue.isPositive} icon={DollarSign} color="bg-emerald-500" />
        <StatCard title="Collected This Month" value={FINANCE_STATS.collectedMonth.value} trend={FINANCE_STATS.collectedMonth.trend} isPositive={FINANCE_STATS.collectedMonth.isPositive} icon={ShieldCheck} color="bg-blue-500" />
        <StatCard title="Pending Payments" value={FINANCE_STATS.pendingAmount.value} trend={FINANCE_STATS.pendingAmount.trend} isPositive={FINANCE_STATS.pendingAmount.isPositive} icon={Clock} color="bg-amber-500" />
        <StatCard title="Overdue Invoices" value={FINANCE_STATS.overdueAmount.value} trend={FINANCE_STATS.overdueAmount.trend} isPositive={FINANCE_STATS.overdueAmount.isPositive} icon={AlertCircle} color="bg-rose-500" />
      </div>

      {/* NAVIGATION TABS */}
      <div className="flex bg-slate-200/50 p-1.5 rounded-2xl w-full overflow-x-auto custom-scrollbar mb-8">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => { setActiveTab(tab.id); setSearchQuery(''); }}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold transition-all whitespace-nowrap flex-1 justify-center ${
                isActive 
                  ? 'bg-white text-indigo-600 shadow-sm ring-1 ring-slate-900/5' 
                  : 'text-slate-500 hover:text-slate-700 hover:bg-slate-200/50'
              }`}
            >
              <Icon size={18} /> {tab.label}
              {tab.id === 'pending' && <span className="ml-1.5 bg-rose-100 text-rose-600 py-0.5 px-2 rounded-full text-[10px]">{pendingInvoices.length}</span>}
            </button>
          );
        })}
      </div>

      {/* DYNAMIC CONTENT AREA */}
      <AnimatePresence mode="wait">
        {activeTab === 'overview' && renderOverview()}
        {activeTab === 'records' && renderTable(paidInvoices, false)}
        {activeTab === 'pending' && renderTable(pendingInvoices, true)}
      </AnimatePresence>

    </div>
  );
};

export default BillingFinance;