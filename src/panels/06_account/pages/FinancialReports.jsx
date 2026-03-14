import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BarChart3, TrendingUp, DollarSign, Download, 
  Calendar, FileText, PieChart, ArrowUpRight, 
  ArrowDownRight, Building2, Stethoscope, 
  Pill, Microscope, FileSpreadsheet, Activity
} from 'lucide-react';

// --- Mock Data ---
const KPI_METRICS = {
  ytdRevenue: 14500000,
  ytdExpense: 8200000,
  netProfit: 6300000,
  profitMargin: 43.4
};

const MONTHLY_TRENDS = [
  { month: 'Oct', revenue: 2100000, expense: 1300000 },
  { month: 'Nov', revenue: 2300000, expense: 1400000 },
  { month: 'Dec', revenue: 2800000, expense: 1500000 },
  { month: 'Jan', revenue: 2200000, expense: 1200000 },
  { month: 'Feb', revenue: 2500000, expense: 1350000 },
  { month: 'Mar', revenue: 2600000, expense: 1450000 }, // Current
];

const DEPARTMENT_REVENUE = [
  { id: 'ipd', name: 'Inpatient (IPD)', amount: 6500000, percentage: 45, trend: 12.5, icon: Building2, color: 'bg-indigo-500' },
  { id: 'opd', name: 'Outpatient (OPD)', amount: 3600000, percentage: 25, trend: 8.2, icon: Stethoscope, color: 'bg-emerald-500' },
  { id: 'pharmacy', name: 'Pharmacy Sales', amount: 2900000, percentage: 20, trend: -2.1, icon: Pill, color: 'bg-blue-500' },
  { id: 'lab', name: 'Lab & Diagnostics', amount: 1500000, percentage: 10, trend: 15.4, icon: Microscope, color: 'bg-amber-500' },
];

const DAILY_CASHFLOW = [
  { date: 'Mar 14', revenue: 145000, expense: 45000, status: 'Reconciled' },
  { date: 'Mar 13', revenue: 162000, expense: 82000, status: 'Reconciled' },
  { date: 'Mar 12', revenue: 128000, expense: 31000, status: 'Reconciled' },
  { date: 'Mar 11', revenue: 195000, expense: 110000, status: 'Reconciled' },
];

// --- Sub-Components ---

const StatCard = ({ title, value, subtitle, icon: Icon, color, trend }) => (
  <div className="bg-white p-5 rounded-[2rem] border border-slate-200 shadow-sm flex flex-col justify-between group hover:shadow-md transition-all">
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
        <span className="text-xl text-slate-400 mr-1">₹</span>
        {typeof value === 'number' ? value.toLocaleString('en-IN') : value}
      </h3>
      <p className="text-[10px] text-slate-400 font-bold uppercase mt-1">{subtitle}</p>
    </div>
  </div>
);

// --- Main Page Component ---

const FinancialReports = () => {
  const [reportType, setReportType] = useState('Overview'); // 'Overview' | 'Daily' | 'Departments'
  const [isExporting, setIsExporting] = useState(false);

  const handleExport = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      alert("Financial Report successfully exported to Excel/PDF.");
    }, 1500);
  };

  const maxChartValue = Math.max(...MONTHLY_TRENDS.map(m => Math.max(m.revenue, m.expense)));

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 max-w-[1400px] mx-auto">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Financial Intelligence</h1>
          <p className="text-slate-500 text-sm font-medium mt-1">Analyze revenue streams, track profit margins, and export official statements.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex bg-white border border-slate-200 p-1 rounded-xl shadow-sm">
            {['Overview', 'Daily Logs'].map(t => (
              <button 
                key={t} onClick={() => setReportType(t)}
                className={`px-5 py-2 rounded-lg text-xs font-bold transition-all ${reportType === t ? 'bg-indigo-50 text-indigo-700' : 'text-slate-500 hover:text-slate-700'}`}
              >
                {t}
              </button>
            ))}
          </div>
          <button 
            onClick={handleExport}
            disabled={isExporting}
            className="px-6 py-2.5 bg-emerald-600 text-white rounded-xl text-sm font-bold hover:bg-emerald-700 transition-colors shadow-md shadow-emerald-200 flex items-center gap-2 disabled:bg-slate-400"
          >
            {isExporting ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"/> : <FileSpreadsheet size={18} />}
            Export Statement
          </button>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto">
        
        {/* TOP KPI STRIP */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard title="YTD Revenue" value={KPI_METRICS.ytdRevenue} subtitle="Fiscal Year 2025-26" icon={TrendingUp} color="bg-indigo-500" trend={14.2} />
          <StatCard title="YTD Expenses" value={KPI_METRICS.ytdExpense} subtitle="Operational Outflows" icon={Activity} color="bg-rose-500" trend={-3.5} />
          <StatCard title="Net Profit (EBITDA)" value={KPI_METRICS.netProfit} subtitle="Before Tax & Amortization" icon={DollarSign} color="bg-emerald-500" trend={18.4} />
          <StatCard title="Profit Margin" value={`${KPI_METRICS.profitMargin}%`} subtitle="Healthy Operating Margin" icon={PieChart} color="bg-blue-500" />
        </div>

        <AnimatePresence mode="wait">
          {reportType === 'Overview' ? (
            <motion.div key="overview" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid grid-cols-1 xl:grid-cols-12 gap-8">
              
              {/* LEFT: Charts & Visuals (8 cols) */}
              <div className="xl:col-span-8 space-y-8">
                
                {/* Monthly Revenue vs Expense Chart */}
                <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
                  <div className="flex justify-between items-center mb-8">
                    <div>
                      <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                        <BarChart3 size={22} className="text-indigo-600" /> 6-Month Financial Trend
                      </h2>
                      <p className="text-sm text-slate-500 mt-1">Comparing total inflows vs operational outflows.</p>
                    </div>
                    <div className="flex items-center gap-4">
                       <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-indigo-500"></div><span className="text-xs font-bold text-slate-500">Revenue</span></div>
                       <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-rose-400"></div><span className="text-xs font-bold text-slate-500">Expense</span></div>
                    </div>
                  </div>

                  {/* Custom CSS Bar Chart */}
                  <div className="relative h-72 flex items-end justify-between pt-6 border-b border-slate-100 pb-2">
                    {MONTHLY_TRENDS.map((data, idx) => (
                      <div key={idx} className="flex flex-col items-center gap-2 flex-1 group">
                        <div className="w-full flex justify-center items-end gap-1.5 sm:gap-3 h-64">
                          {/* Revenue Bar */}
                          <div 
                            className="w-1/3 max-w-[2rem] bg-indigo-500 rounded-t-lg transition-all duration-700 ease-out group-hover:bg-indigo-400 relative"
                            style={{ height: `${(data.revenue / maxChartValue) * 100}%` }}
                          >
                             {/* Tooltip on hover */}
                             <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] font-bold py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10">
                               ₹{(data.revenue/100000).toFixed(1)}L
                             </div>
                          </div>
                          {/* Expense Bar */}
                          <div 
                            className="w-1/3 max-w-[2rem] bg-rose-400 rounded-t-lg transition-all duration-700 ease-out group-hover:bg-rose-300 relative"
                            style={{ height: `${(data.expense / maxChartValue) * 100}%` }}
                          >
                             <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] font-bold py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10">
                               ₹{(data.expense/100000).toFixed(1)}L
                             </div>
                          </div>
                        </div>
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{data.month}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Departmental Breakdown */}
                <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
                  <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2 mb-6">
                    <PieChart size={22} className="text-indigo-600" /> Revenue by Department
                  </h2>
                  <div className="space-y-6">
                    {DEPARTMENT_REVENUE.map((dept) => (
                      <div key={dept.id} className="relative">
                        <div className="flex justify-between items-end mb-2">
                          <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-xl text-white shadow-sm ${dept.color}`}>
                              <dept.icon size={16} />
                            </div>
                            <div>
                              <h4 className="font-bold text-slate-800 text-sm">{dept.name}</h4>
                              <p className="text-[10px] font-bold text-slate-400 mt-0.5">{dept.percentage}% of Total Revenue</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-black text-slate-900">₹{dept.amount.toLocaleString('en-IN')}</p>
                            <p className={`text-[10px] font-black uppercase flex items-center justify-end gap-0.5 mt-0.5 ${dept.trend > 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
                              {dept.trend > 0 ? <ArrowUpRight size={10}/> : <ArrowDownRight size={10}/>} {Math.abs(dept.trend)}% vs Last Month
                            </p>
                          </div>
                        </div>
                        {/* Progress Bar */}
                        <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${dept.percentage}%` }}
                            transition={{ duration: 1, ease: "easeOut" }}
                            className={`h-full rounded-full ${dept.color}`} 
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* RIGHT: Formal P&L Statement (4 cols) */}
              <div className="xl:col-span-4">
                <div className="bg-slate-900 rounded-[2.5rem] border border-slate-800 shadow-xl overflow-hidden sticky top-8 flex flex-col">
                  <div className="p-8 pb-6 border-b border-white/10 relative overflow-hidden">
                    <div className="relative z-10">
                      <div className="flex items-center gap-2 text-indigo-400 mb-2">
                        <FileText size={16} />
                        <span className="text-[10px] font-black uppercase tracking-widest">Statement generated Live</span>
                      </div>
                      <h2 className="text-2xl font-black text-white">Profit & Loss</h2>
                      <p className="text-slate-400 text-xs mt-1">Fiscal Year to Date (FY 25-26)</p>
                    </div>
                    <DollarSign size={120} className="absolute -right-6 -bottom-6 text-white/5 rotate-12" />
                  </div>

                  <div className="p-8 flex-1 space-y-6 bg-slate-800/50">
                    
                    {/* Income Block */}
                    <div>
                      <p className="text-[10px] font-black text-emerald-400 uppercase tracking-widest mb-3 border-b border-white/10 pb-1">Gross Income</p>
                      <div className="space-y-2 text-sm text-slate-300">
                        <div className="flex justify-between"><span>Operating Revenue</span><span>₹1,45,00,000</span></div>
                        <div className="flex justify-between"><span>Non-Operating Revenue</span><span>₹1,20,000</span></div>
                        <div className="flex justify-between font-bold text-white pt-2"><span>Total Gross Income</span><span>₹1,46,20,000</span></div>
                      </div>
                    </div>

                    {/* Expense Block */}
                    <div>
                      <p className="text-[10px] font-black text-rose-400 uppercase tracking-widest mb-3 border-b border-white/10 pb-1">Operating Expenses</p>
                      <div className="space-y-2 text-sm text-slate-300">
                        <div className="flex justify-between"><span>Salaries & Wages</span><span>₹42,00,000</span></div>
                        <div className="flex justify-between"><span>Medical Supplies</span><span>₹28,00,000</span></div>
                        <div className="flex justify-between"><span>Facility & Utilities</span><span>₹8,50,000</span></div>
                        <div className="flex justify-between"><span>Admin & General</span><span>₹3,50,000</span></div>
                        <div className="flex justify-between font-bold text-white pt-2"><span>Total Expenses</span><span>₹82,00,000</span></div>
                      </div>
                    </div>

                    {/* Net Income */}
                    <div className="pt-4 border-t-2 border-white/20">
                      <p className="text-[10px] font-black text-indigo-300 uppercase tracking-widest mb-1">Net Income Before Taxes</p>
                      <div className="flex justify-between items-baseline">
                        <span className="text-4xl font-black text-emerald-400">₹64.2<span className="text-2xl">L</span></span>
                        <span className="text-sm font-bold text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded-lg">43.9% Margin</span>
                      </div>
                    </div>

                  </div>
                  
                  <div className="p-6 bg-slate-900 border-t border-white/10">
                    <button 
                      onClick={handleExport}
                      className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-black text-sm hover:bg-indigo-500 transition-colors flex items-center justify-center gap-2"
                    >
                      <Download size={18} /> Download Official PDF
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            
            /* DAILY LOGS VIEW */
            <motion.div key="daily" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden min-h-[500px]">
                <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
                  <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                    <Calendar size={22} className="text-indigo-600" /> Daily Cash Register
                  </h2>
                  <button className="text-sm font-bold text-indigo-600 hover:underline">View Specific Date</button>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50/50 text-[10px] font-black uppercase text-slate-400 tracking-widest border-b border-slate-100">
                      <tr>
                        <th className="px-8 py-4">Date</th>
                        <th className="px-6 py-4">Total Inflows (Revenue)</th>
                        <th className="px-6 py-4">Total Outflows (Expense)</th>
                        <th className="px-6 py-4">Net Daily Position</th>
                        <th className="px-8 py-4 text-right">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                      {DAILY_CASHFLOW.map((log, idx) => {
                        const net = log.revenue - log.expense;
                        return (
                          <tr key={idx} className="hover:bg-slate-50 transition-colors">
                            <td className="px-8 py-5 font-bold text-slate-900">{log.date}, 2026</td>
                            <td className="px-6 py-5 font-bold text-emerald-600">₹{log.revenue.toLocaleString()}</td>
                            <td className="px-6 py-5 font-bold text-rose-600">₹{log.expense.toLocaleString()}</td>
                            <td className="px-6 py-5">
                              <span className={`font-black text-lg ${net > 0 ? 'text-indigo-600' : 'text-rose-600'}`}>
                                {net > 0 ? '+' : ''}₹{net.toLocaleString()}
                              </span>
                            </td>
                            <td className="px-8 py-5 text-right">
                              <span className="bg-slate-100 text-slate-500 font-black text-[10px] uppercase tracking-widest px-3 py-1 rounded-full">
                                {log.status}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default FinancialReports;