import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Receipt, Search, Filter, Plus, 
  Building2, Wrench, Zap, Briefcase, 
  Stethoscope, Clock, CheckCircle2, 
  ArrowRight, CreditCard, Banknote, 
  UploadCloud, FileText, X, ShieldCheck
} from 'lucide-react';

// --- Mock Data ---
const EXPENSE_CATEGORIES = [
  { id: 'Medical Supplies', icon: Stethoscope, color: 'text-emerald-600', bg: 'bg-emerald-50' },
  { id: 'Facility Maintenance', icon: Wrench, color: 'text-amber-600', bg: 'bg-amber-50' },
  { id: 'Utilities & Power', icon: Zap, color: 'text-blue-600', bg: 'bg-blue-50' },
  { id: 'Administrative', icon: Briefcase, color: 'text-purple-600', bg: 'bg-purple-50' },
  { id: 'Vendor/Pharmacy', icon: Building2, color: 'text-indigo-600', bg: 'bg-indigo-50' }
];

const EXPENSES_DB = [
  { id: 'EXP-1042', payee: 'Global Pharma Corp', category: 'Vendor/Pharmacy', amount: 125400, date: 'Mar 14, 2026', status: 'Pending', ref: 'INV-GP-009' },
  { id: 'EXP-1041', payee: 'City Power Board', category: 'Utilities & Power', amount: 45000, date: 'Mar 13, 2026', status: 'Paid', ref: 'EB-MAR-26' },
  { id: 'EXP-1040', payee: 'MedTech Surgical Inc', category: 'Medical Supplies', amount: 88500, date: 'Mar 12, 2026', status: 'Pending', ref: 'INV-MT-882' },
  { id: 'EXP-1039', payee: 'Apex Plumbers', category: 'Facility Maintenance', amount: 12500, date: 'Mar 10, 2026', status: 'Paid', ref: 'REC-099' },
  { id: 'EXP-1038', payee: 'OfficeMart Solutions', category: 'Administrative', amount: 4200, date: 'Mar 09, 2026', status: 'Paid', ref: 'REC-098' },
];

// --- Sub-Components ---

const StatCard = ({ title, value, subtitle, icon: Icon, color }) => (
  <div className="bg-white p-5 rounded-[2rem] border border-slate-100 shadow-sm flex items-start gap-4 transition-all hover:shadow-md">
    <div className={`p-3 rounded-2xl ${color} bg-opacity-10 shrink-0`}>
      <Icon size={24} className={color.replace('bg-', 'text-')} />
    </div>
    <div>
      <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">{title}</p>
      <h3 className="text-2xl font-black text-slate-900">{value}</h3>
      <p className="text-[10px] text-slate-400 font-bold uppercase mt-1">{subtitle}</p>
    </div>
  </div>
);

// --- Main Page Component ---

const ExpenseManagement = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('All');
  const [activeExpenseId, setActiveExpenseId] = useState(null); // null = Add Mode
  const [isProcessing, setIsProcessing] = useState(false);

  const activeExpense = useMemo(() => EXPENSES_DB.find(e => e.id === activeExpenseId), [activeExpenseId]);

  const filteredExpenses = useMemo(() => {
    return EXPENSES_DB.filter(e => {
      const matchesSearch = e.payee.toLowerCase().includes(searchQuery.toLowerCase()) || e.id.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesFilter = filterType === 'All' || e.status === filterType || e.category === filterType;
      return matchesSearch && matchesFilter;
    });
  }, [searchQuery, filterType]);

  const handleAction = (e) => {
    e.preventDefault();
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      alert(activeExpense ? `Payment to ${activeExpense.payee} recorded successfully.` : "New expense added to ledger.");
      setActiveExpenseId(null);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 max-w-[1400px] mx-auto">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Expense Management</h1>
          <p className="text-slate-500 text-sm font-medium mt-1">Track operational outflows, categorize spending, and settle vendor invoices.</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setActiveExpenseId(null)}
            className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-bold hover:bg-indigo-700 transition-colors shadow-md shadow-indigo-200 flex items-center gap-2"
          >
            <Plus size={18} /> Record New Expense
          </button>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto">
        
        {/* KPI STATS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard title="Total Spent (MTD)" value="₹ 4.8L" subtitle="March 2026" icon={Receipt} color="bg-blue-500" />
          <StatCard title="Pending Payables" value="₹ 2.1L" subtitle="2 Vendor Invoices" icon={Clock} color="bg-amber-500" />
          <StatCard title="Largest Category" value="Supplies" subtitle="45% of outflows" icon={Stethoscope} color="bg-emerald-500" />
          <StatCard title="Processed Today" value="03" subtitle="Settlements" icon={CheckCircle2} color="bg-indigo-500" />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
          
          {/* LEFT COLUMN: Expense Ledger (7 cols) */}
          <div className="xl:col-span-7 space-y-6">
            
            {/* Filters & Search */}
            <div className="bg-white p-4 rounded-[2rem] border border-slate-200 shadow-sm space-y-4">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" placeholder="Search Payee, Vendor, or ID..." 
                  value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none text-sm transition-all font-medium"
                />
              </div>
              <div className="flex gap-2 overflow-x-auto pb-1 custom-scrollbar">
                {['All', 'Pending', 'Paid', 'Medical Supplies', 'Facility Maintenance'].map(t => (
                  <button 
                    key={t} onClick={() => setFilterType(t)}
                    className={`px-5 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all shrink-0 ${
                      filterType === t ? 'bg-indigo-600 text-white shadow-md' : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Ledger List */}
            <div className="bg-white rounded-[2rem] border border-slate-200 shadow-sm overflow-hidden flex flex-col min-h-[600px]">
              <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
                <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Expense Ledger</span>
                <span className="bg-indigo-100 text-indigo-700 py-0.5 px-2 rounded-full text-[10px] font-bold">{filteredExpenses.length} Records</span>
              </div>
              
              <div className="flex-1 overflow-y-auto custom-scrollbar p-3 space-y-2">
                <AnimatePresence>
                  {filteredExpenses.map(expense => {
                    const isActive = activeExpenseId === expense.id;
                    const catConfig = EXPENSE_CATEGORIES.find(c => c.id === expense.category) || EXPENSE_CATEGORIES[3];
                    const IconComp = catConfig.icon;

                    return (
                      <motion.button
                        key={expense.id}
                        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }}
                        onClick={() => setActiveExpenseId(expense.id)}
                        className={`w-full text-left p-4 rounded-2xl transition-all flex items-start justify-between border-2 group ${
                          isActive ? 'bg-indigo-50/50 border-indigo-600 shadow-sm ring-2 ring-indigo-50' : 'bg-white border-slate-100 hover:border-indigo-200 hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-start gap-4">
                          <div className={`p-3 rounded-xl flex items-center justify-center shrink-0 transition-colors ${catConfig.bg} ${catConfig.color}`}>
                            <IconComp size={20}/>
                          </div>
                          <div>
                            <h3 className={`font-black text-sm ${isActive ? 'text-indigo-900' : 'text-slate-900'}`}>{expense.payee}</h3>
                            <div className="flex items-center gap-2 mt-0.5">
                              <p className={`text-[10px] font-bold ${isActive ? 'text-indigo-500' : 'text-slate-400'}`}>{expense.id}</p>
                              <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                              <p className={`text-[10px] font-bold ${isActive ? 'text-indigo-500' : 'text-slate-400'} uppercase`}>{expense.category}</p>
                            </div>
                            <span className={`inline-flex items-center gap-1 mt-2 px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-wider border ${
                              expense.status === 'Paid' ? 'bg-emerald-50 text-emerald-600 border-emerald-200' : 'bg-amber-50 text-amber-600 border-amber-200'
                            }`}>
                              {expense.status === 'Paid' ? <CheckCircle2 size={10}/> : <Clock size={10}/>}
                              {expense.status}
                            </span>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className={`font-black text-lg ${isActive ? 'text-indigo-600' : 'text-slate-800'}`}>₹{expense.amount.toLocaleString()}</p>
                          <p className={`text-[10px] font-bold ${isActive ? 'text-indigo-400' : 'text-slate-400'}`}>{expense.date}</p>
                        </div>
                      </motion.button>
                    );
                  })}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Action Console (5 cols) */}
          <div className="xl:col-span-5">
            <AnimatePresence mode="wait">
              
              {/* STATE 1: VIEW/SETTLE PENDING EXPENSE */}
              {activeExpense ? (
                <motion.div
                  key={`view-${activeExpense.id}`}
                  initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                  className="bg-white rounded-[2.5rem] border border-slate-200 shadow-xl overflow-hidden flex flex-col sticky top-8"
                >
                  <div className="p-8 bg-slate-900 text-white relative overflow-hidden">
                    <div className="relative z-10 flex justify-between items-start">
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <span className={`px-2.5 py-1 rounded text-[10px] font-black uppercase tracking-widest border ${
                            activeExpense.status === 'Paid' ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30' : 'bg-amber-500/20 text-amber-300 border-amber-500/30'
                          }`}>
                            {activeExpense.status} INVOICE
                          </span>
                          <span className="text-sm font-mono text-slate-400">{activeExpense.id}</span>
                        </div>
                        <h2 className="text-2xl font-black mb-1">{activeExpense.payee}</h2>
                        <p className="text-slate-400 text-sm font-medium">Ref: {activeExpense.ref} • {activeExpense.date}</p>
                      </div>
                      <button onClick={() => setActiveExpenseId(null)} className="p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors">
                        <X size={18} />
                      </button>
                    </div>
                  </div>

                  <div className="p-8 bg-slate-50/50 flex-1">
                    <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm mb-6 space-y-4">
                      <div className="flex justify-between items-center pb-4 border-b border-slate-100">
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Total Amount</span>
                        <span className="text-3xl font-black text-slate-900">₹{activeExpense.amount.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-500 font-medium">Category</span>
                        <span className="font-bold text-slate-800">{activeExpense.category}</span>
                      </div>
                      <div className="flex justify-between text-sm items-center">
                        <span className="text-slate-500 font-medium">Original Invoice</span>
                        <button className="text-indigo-600 font-bold hover:underline flex items-center gap-1">
                          View PDF <ArrowRight size={14}/>
                        </button>
                      </div>
                    </div>

                    {activeExpense.status === 'Pending' && (
                      <form onSubmit={handleAction} className="space-y-6">
                        <div>
                          <label className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3 block">Process Payment</label>
                          <div className="grid grid-cols-3 gap-2">
                            {['Bank Transfer', 'Credit Card', 'Cheque'].map(m => (
                              <button type="button" key={m} className="p-3 border border-slate-200 bg-white rounded-xl text-[10px] font-black uppercase text-slate-600 hover:border-indigo-500 transition-colors focus:ring-2 focus:ring-indigo-500/20">
                                {m}
                              </button>
                            ))}
                          </div>
                        </div>
                        <button 
                          type="submit" disabled={isProcessing}
                          className="w-full py-4 bg-emerald-600 text-white rounded-2xl font-black text-lg shadow-lg shadow-emerald-200 hover:bg-emerald-700 transition-all flex items-center justify-center gap-2"
                        >
                          {isProcessing ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <><ShieldCheck size={20} /> Mark as Paid</>}
                        </button>
                      </form>
                    )}

                    {activeExpense.status === 'Paid' && (
                      <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-2xl flex items-center gap-3">
                         <CheckCircle2 size={24} className="text-emerald-500 shrink-0" />
                         <div>
                           <p className="text-sm font-bold text-emerald-900">Payment Settled</p>
                           <p className="text-xs text-emerald-700 mt-0.5">This vendor invoice has already been cleared.</p>
                         </div>
                      </div>
                    )}
                  </div>
                </motion.div>
              ) : 
              
              /* STATE 2: QUICK ADD EXPENSE FORM */
              (
                <motion.div
                  key="add-form"
                  initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                  className="bg-white rounded-[2.5rem] border border-slate-200 shadow-xl overflow-hidden flex flex-col sticky top-8"
                >
                  <div className="p-6 border-b border-slate-100 bg-slate-50/50">
                    <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                      <Plus size={20} className="text-indigo-600" /> Record New Expense
                    </h2>
                  </div>

                  <div className="p-6 flex-1 overflow-y-auto">
                    <form onSubmit={handleAction} className="space-y-6">
                      
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Payee / Vendor Name *</label>
                        <input type="text" placeholder="e.g., Local Medical Suppliers" required className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none text-sm font-bold text-slate-800" />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Amount *</label>
                          <div className="relative">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-black">₹</span>
                            <input type="number" placeholder="0.00" required className="w-full pl-8 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none text-sm font-black text-slate-900" />
                          </div>
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Date *</label>
                          <input type="date" required className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none text-sm font-bold text-slate-700" />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Expense Category *</label>
                        <select required className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none text-sm font-bold text-slate-700 appearance-none">
                          {EXPENSE_CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.id}</option>)}
                        </select>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Payment Status</label>
                        <div className="flex gap-3">
                          <label className="flex-1 flex items-center justify-center gap-2 p-3 border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-50 transition-colors has-[:checked]:border-emerald-500 has-[:checked]:bg-emerald-50">
                            <input type="radio" name="status" value="paid" className="hidden" />
                            <span className="text-xs font-bold text-slate-700">Already Paid</span>
                          </label>
                          <label className="flex-1 flex items-center justify-center gap-2 p-3 border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-50 transition-colors has-[:checked]:border-amber-500 has-[:checked]:bg-amber-50">
                            <input type="radio" name="status" value="pending" defaultChecked className="hidden" />
                            <span className="text-xs font-bold text-slate-700">Pending / To Pay</span>
                          </label>
                        </div>
                      </div>

                      {/* File Upload Area */}
                      <div className="border-2 border-dashed border-slate-200 rounded-2xl p-6 flex flex-col items-center justify-center bg-slate-50/50 hover:bg-slate-50 transition-colors cursor-pointer group">
                        <div className="p-3 bg-white rounded-xl shadow-sm mb-3 group-hover:scale-110 transition-transform">
                          <UploadCloud size={20} className="text-indigo-500" />
                        </div>
                        <p className="text-sm font-bold text-slate-700">Upload Receipt / Invoice</p>
                        <p className="text-xs text-slate-400 mt-1">PDF, JPG up to 5MB</p>
                      </div>

                      <button 
                        type="submit" disabled={isProcessing}
                        className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-black text-lg shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all flex items-center justify-center gap-2"
                      >
                        {isProcessing ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : 'Save to Ledger'}
                      </button>
                    </form>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ExpenseManagement;