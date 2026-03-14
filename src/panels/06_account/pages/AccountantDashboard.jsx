import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  DollarSign, TrendingUp, PieChart, FileText, 
  Download, ArrowUpRight, ArrowDownRight, Calendar,
  CreditCard, Banknote, ShieldCheck, Search,
  Filter, CheckCircle2, AlertCircle, Clock,
  MoreVertical, FileSpreadsheet, Building2
} from 'lucide-react';

// --- Mock Data ---
const FINANCIAL_STATS = {
  totalRevenue: 345000,
  pendingReceivables: 124000,
  insuranceClaims: 450000,
  refundsProcessed: 12500
};

const REVENUE_SPLIT = [
  { source: 'OPD Consultations', amount: 85000, percentage: 25, color: 'bg-indigo-500' },
  { source: 'IPD / Admissions', amount: 155000, percentage: 45, color: 'bg-emerald-500' },
  { source: 'Pharmacy', amount: 69000, percentage: 20, color: 'bg-blue-500' },
  { source: 'Diagnostics / Lab', amount: 36000, percentage: 10, color: 'bg-amber-500' },
];

const TRANSACTIONS = [
  { id: 'TXN-0992', patient: 'Rajesh Kumar', uhid: 'UHID-8842', dept: 'IPD Billing', amount: 45000, method: 'Insurance (TPA)', status: 'Pending Approval', date: 'Mar 14, 10:30 AM' },
  { id: 'TXN-0993', patient: 'Smriti Irani', uhid: 'UHID-1120', dept: 'Pharmacy', amount: 2450, method: 'UPI', status: 'Completed', date: 'Mar 14, 11:05 AM' },
  { id: 'TXN-0994', patient: 'Amit Patel', uhid: 'UHID-5540', dept: 'OPD Consult', amount: 800, method: 'Cash', status: 'Completed', date: 'Mar 14, 11:20 AM' },
  { id: 'TXN-0995', patient: 'Sarah Miller', uhid: 'UHID-5541', dept: 'Radiology', amount: 4500, method: 'Credit Card', status: 'Completed', date: 'Mar 14, 11:45 AM' },
  { id: 'TXN-0996', patient: 'James Wilson', uhid: 'UHID-9011', dept: 'IPD Billing', amount: 12000, method: 'Cash', status: 'Overdue', date: 'Mar 13, 04:00 PM' },
];

// --- Sub-Components ---

const StatCard = ({ title, value, subtitle, icon: Icon, color, isCurrency = true, trend }) => (
  <div className="bg-white p-5 rounded-[2rem] border border-slate-100 shadow-sm flex flex-col justify-between group hover:shadow-md transition-all">
    <div className="flex justify-between items-start mb-4">
      <div className={`p-3 rounded-2xl ${color} bg-opacity-10 shrink-0`}>
        <Icon size={24} className={color.replace('bg-', 'text-')} />
      </div>
      {trend && (
        <span className={`text-[10px] font-black px-2 py-1 rounded-full flex items-center gap-1 ${
          trend > 0 ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'
        }`}>
          {trend > 0 ? <ArrowUpRight size={12}/> : <ArrowDownRight size={12}/>}
          {Math.abs(trend)}%
        </span>
      )}
    </div>
    <div>
      <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">{title}</p>
      <h3 className="text-3xl font-black text-slate-900">
        {isCurrency && <span className="text-xl text-slate-400 mr-1">₹</span>}
        {value.toLocaleString('en-IN')}
      </h3>
      <p className="text-[10px] text-slate-400 font-bold uppercase mt-1">{subtitle}</p>
    </div>
  </div>
);

// --- Main Page Component ---

const AccountantDashboard = () => {
  const [dateFilter, setDateFilter] = useState('Today');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTransactions = useMemo(() => {
    return TRANSACTIONS.filter(t => 
      t.patient.toLowerCase().includes(searchQuery.toLowerCase()) || 
      t.id.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800">
      
      {/* HEADER */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8 gap-6 max-w-[1400px] mx-auto">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Finance & Accounting</h1>
          <p className="text-slate-500 text-sm font-medium mt-1">Monitor revenue streams, manage payables, and generate financial reports.</p>
        </div>
        
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex bg-white border border-slate-200 p-1 rounded-xl shadow-sm">
            {['Today', 'This Week', 'This Month'].map(t => (
              <button 
                key={t} onClick={() => setDateFilter(t)}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${dateFilter === t ? 'bg-indigo-50 text-indigo-700' : 'text-slate-500 hover:text-slate-700'}`}
              >
                {t}
              </button>
            ))}
          </div>
          <button className="px-5 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-bold hover:bg-indigo-700 transition-all shadow-md shadow-indigo-200 flex items-center gap-2">
            <Download size={18} /> Export Report
          </button>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto">
        
        {/* KPI STATS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard title="Total Collection" value={FINANCIAL_STATS.totalRevenue} subtitle="Realized Revenue" icon={DollarSign} color="bg-emerald-500" trend={12.5} />
          <StatCard title="Receivables" value={FINANCIAL_STATS.pendingReceivables} subtitle="Pending Patient Bills" icon={Clock} color="bg-amber-500" trend={-2.4} />
          <StatCard title="TPA / Insurance" value={FINANCIAL_STATS.insuranceClaims} subtitle="Awaiting Disbursement" icon={Building2} color="bg-blue-500" trend={8.1} />
          <StatCard title="Refunds / Voids" value={FINANCIAL_STATS.refundsProcessed} subtitle="Processed Today" icon={ArrowDownRight} color="bg-rose-500" />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
          
          {/* LEFT COLUMN: Main Ledger & Visuals (8 cols) */}
          <div className="xl:col-span-8 space-y-8">
            
            {/* Revenue Split Chart */}
            <div className="bg-white p-6 rounded-[2rem] border border-slate-200 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <PieChart size={20} className="text-indigo-600" /> Revenue Split by Department
                </h2>
                <button className="text-xs font-bold text-indigo-600 hover:bg-indigo-50 px-3 py-1.5 rounded-lg transition-all">
                  View Detailed Breakdown
                </button>
              </div>

              {/* Stacked Bar */}
              <div className="w-full h-8 flex rounded-full overflow-hidden mb-6 shadow-inner">
                {REVENUE_SPLIT.map((item, idx) => (
                  <div 
                    key={idx} 
                    className={`h-full ${item.color} transition-all duration-500 hover:opacity-80 cursor-pointer`}
                    style={{ width: `${item.percentage}%` }}
                    title={`${item.source}: ${item.percentage}%`}
                  />
                ))}
              </div>

              {/* Legend */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {REVENUE_SPLIT.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <div className={`w-3 h-3 rounded-full mt-1 shrink-0 ${item.color}`} />
                    <div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{item.source}</p>
                      <p className="text-sm font-bold text-slate-800">₹{item.amount.toLocaleString('en-IN')}</p>
                      <p className="text-xs text-slate-500 font-medium">{item.percentage}%</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Transactions Ledger */}
            <div className="bg-white rounded-[2rem] border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <FileText size={20} className="text-indigo-600" /> Payment Ledger
                </h2>
                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <div className="relative flex-1 sm:w-64">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
                    <input 
                      type="text" placeholder="Search TXN ID or Patient..." 
                      value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-xs outline-none focus:ring-2 focus:ring-indigo-500/20 shadow-sm"
                    />
                  </div>
                  <button className="p-2 border border-slate-200 rounded-xl text-slate-500 hover:bg-slate-50 bg-white"><Filter size={16}/></button>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50/50 text-[10px] font-black uppercase text-slate-400 tracking-widest border-b border-slate-100">
                    <tr>
                      <th className="px-6 py-4">Transaction & Date</th>
                      <th className="px-6 py-4">Patient / Dept</th>
                      <th className="px-6 py-4">Amount & Method</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {filteredTransactions.map((txn) => (
                      <tr key={txn.id} className="hover:bg-slate-50 transition-colors group">
                        <td className="px-6 py-4">
                          <p className="font-mono font-bold text-slate-800">{txn.id}</p>
                          <p className="text-[10px] text-slate-400 font-bold uppercase mt-0.5">{txn.date}</p>
                        </td>
                        <td className="px-6 py-4">
                          <p className="font-bold text-slate-900">{txn.patient}</p>
                          <p className="text-[10px] font-bold text-indigo-600 uppercase mt-0.5">{txn.dept}</p>
                        </td>
                        <td className="px-6 py-4">
                          <p className="font-bold text-slate-900">₹{txn.amount.toLocaleString('en-IN')}</p>
                          <div className="flex items-center gap-1 mt-0.5 text-slate-500">
                            {txn.method.includes('Card') ? <CreditCard size={12}/> : 
                             txn.method.includes('Insurance') ? <ShieldCheck size={12}/> : <Banknote size={12}/>}
                            <span className="text-[10px] font-bold uppercase">{txn.method}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`px-2.5 py-1 rounded-md text-[10px] font-black uppercase flex items-center gap-1.5 w-max border ${
                            txn.status === 'Completed' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                            txn.status === 'Overdue' ? 'bg-rose-50 text-rose-700 border-rose-100' :
                            'bg-amber-50 text-amber-700 border-amber-100'
                          }`}>
                            {txn.status === 'Completed' ? <CheckCircle2 size={12}/> : 
                             txn.status === 'Overdue' ? <AlertCircle size={12}/> : <Clock size={12}/>}
                            {txn.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all" title="View Receipt">
                            <FileSpreadsheet size={18}/>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Actions & Alerts (4 cols) */}
          <div className="xl:col-span-4 space-y-6">
            
            {/* Quick Actions */}
            <div className="bg-slate-900 rounded-[2rem] p-6 text-white shadow-xl">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">Financial Actions</h3>
              <div className="space-y-3">
                <button className="w-full py-3 px-4 bg-white/10 hover:bg-white/20 border border-white/10 rounded-xl text-sm font-bold transition-all flex items-center justify-between group">
                  <span className="flex items-center gap-3"><FileText size={18} className="text-indigo-400"/> Generate Invoice</span>
                  <ArrowUpRight size={16} className="text-slate-400 group-hover:text-white transition-colors"/>
                </button>
                <button className="w-full py-3 px-4 bg-white/10 hover:bg-white/20 border border-white/10 rounded-xl text-sm font-bold transition-all flex items-center justify-between group">
                  <span className="flex items-center gap-3"><ShieldCheck size={18} className="text-emerald-400"/> File TPA Claim</span>
                  <ArrowUpRight size={16} className="text-slate-400 group-hover:text-white transition-colors"/>
                </button>
                <button className="w-full py-3 px-4 bg-white/10 hover:bg-white/20 border border-white/10 rounded-xl text-sm font-bold transition-all flex items-center justify-between group">
                  <span className="flex items-center gap-3"><Banknote size={18} className="text-amber-400"/> Issue Refund</span>
                  <ArrowUpRight size={16} className="text-slate-400 group-hover:text-white transition-colors"/>
                </button>
              </div>
            </div>

            {/* Action Required / Receivables */}
            <div className="bg-white rounded-[2rem] border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-5 border-b border-slate-100 flex items-center gap-3">
                <div className="p-2 bg-rose-100 text-rose-600 rounded-lg">
                  <AlertCircle size={18} />
                </div>
                <h3 className="font-bold text-slate-900">Action Required</h3>
              </div>
              <div className="divide-y divide-slate-100 p-2">
                
                <div className="p-4 hover:bg-slate-50 rounded-xl transition-colors cursor-pointer">
                  <div className="flex justify-between items-start mb-1">
                    <p className="text-sm font-bold text-slate-800">James Wilson <span className="text-xs text-slate-500 font-normal">(Discharged)</span></p>
                    <p className="text-sm font-black text-rose-600">₹12,000</p>
                  </div>
                  <p className="text-xs text-slate-500 mb-3">Pending final IPD settlement. Overdue by 2 days.</p>
                  <button className="w-full py-2 bg-indigo-50 text-indigo-700 rounded-lg text-xs font-bold hover:bg-indigo-100 transition-colors">
                    Send Payment Link
                  </button>
                </div>

                <div className="p-4 hover:bg-slate-50 rounded-xl transition-colors cursor-pointer">
                  <div className="flex justify-between items-start mb-1">
                    <p className="text-sm font-bold text-slate-800">Star Health TPA</p>
                    <p className="text-sm font-black text-amber-600">₹45,000</p>
                  </div>
                  <p className="text-xs text-slate-500 mb-3">Query raised regarding TXN-0992 documentation.</p>
                  <button className="w-full py-2 bg-white border border-slate-200 text-slate-600 rounded-lg text-xs font-bold hover:bg-slate-50 transition-colors">
                    Upload Documents
                  </button>
                </div>

              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountantDashboard;