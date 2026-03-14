import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Receipt, Search, Filter, CreditCard, 
  Banknote, Smartphone, Download, ShieldCheck, 
  CheckCircle2, AlertCircle, Clock, FileText, 
  Activity, Pill, Stethoscope, ArrowRight, 
  Building2, Calendar
} from 'lucide-react';

// --- Mock Data ---
const INITIAL_INVOICES = [
  { 
    id: 'INV-2026-8801', date: 'Mar 14, 2026', dueDate: 'Mar 14, 2026', 
    type: 'Consultation', department: 'Neurology', doctor: 'Dr. Rahul Verma',
    status: 'Unpaid', amount: 1200,
    items: [
      { desc: 'Initial Specialist Consultation', amount: 1200 }
    ]
  },
  { 
    id: 'INV-2026-8802', date: 'Mar 10, 2026', dueDate: 'Mar 12, 2026', 
    type: 'Pharmacy', department: 'Outpatient Pharmacy', doctor: 'Self',
    status: 'Overdue', amount: 845,
    items: [
      { desc: 'Amoxicillin 500mg (15 Tabs)', amount: 300 },
      { desc: 'Pantoprazole 40mg (5 Tabs)', amount: 245 },
      { desc: 'Paracetamol 650mg (10 Tabs)', amount: 300 }
    ]
  },
  { 
    id: 'INV-2026-7750', date: 'Feb 10, 2026', dueDate: 'Feb 10, 2026', 
    type: 'Lab Test', department: 'Pathology', doctor: 'Dr. Sarah Jenkins',
    status: 'Paid', amount: 2500, paidOn: 'Feb 10, 2026, 11:30 AM', ref: 'UPI-8892100',
    items: [
      { desc: 'Comprehensive Metabolic Panel', amount: 1800 },
      { desc: 'Lipid Profile', amount: 700 }
    ]
  },
  { 
    id: 'INV-2025-1022', date: 'Nov 22, 2025', dueDate: 'Nov 24, 2025', 
    type: 'Radiology', department: 'Imaging Center', doctor: 'Dr. Vikram Das',
    status: 'Paid', amount: 6500, paidOn: 'Nov 23, 2025, 09:15 AM', ref: 'CRD-XXXX-4421',
    items: [
      { desc: 'MRI Brain w/ Contrast', amount: 6500 }
    ]
  }
];

const TYPE_CONFIG = {
  'Consultation': { icon: Stethoscope, color: 'text-indigo-600', bg: 'bg-indigo-50' },
  'Pharmacy': { icon: Pill, color: 'text-emerald-600', bg: 'bg-emerald-50' },
  'Lab Test': { icon: Activity, color: 'text-blue-600', bg: 'bg-blue-50' },
  'Radiology': { icon: Building2, color: 'text-purple-600', bg: 'bg-purple-50' }
};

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

const BillingPayments = () => {
  const [invoices, setInvoices] = useState(INITIAL_INVOICES);
  const [filter, setFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeInvoiceId, setActiveInvoiceId] = useState(invoices[0].id);
  
  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [isProcessing, setIsProcessing] = useState(false);

  const activeInvoice = useMemo(() => invoices.find(i => i.id === activeInvoiceId), [activeInvoiceId, invoices]);

  const filteredInvoices = useMemo(() => {
    return invoices.filter(inv => {
      const matchesSearch = inv.id.toLowerCase().includes(searchQuery.toLowerCase()) || inv.type.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesFilter = filter === 'All' || 
                            (filter === 'Unpaid' && (inv.status === 'Unpaid' || inv.status === 'Overdue')) || 
                            inv.status === filter;
      return matchesSearch && matchesFilter;
    });
  }, [searchQuery, filter, invoices]);

  const outstandingAmount = invoices.filter(i => i.status !== 'Paid').reduce((sum, i) => sum + i.amount, 0);

  const handlePayment = (e) => {
    e.preventDefault();
    setIsProcessing(true);
    
    setTimeout(() => {
      setIsProcessing(false);
      // Update local state to reflect payment
      setInvoices(prev => prev.map(inv => 
        inv.id === activeInvoiceId 
          ? { ...inv, status: 'Paid', paidOn: 'Just Now', ref: `TXN-${Math.floor(Math.random() * 1000000)}` } 
          : inv
      ));
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 max-w-[1400px] mx-auto">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Billing & Payments</h1>
          <p className="text-slate-500 text-sm font-medium mt-1">View your medical invoices, track expenses, and make secure online payments.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-5 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl text-sm font-bold shadow-sm hover:bg-slate-50 transition-all flex items-center gap-2">
            <Download size={18} /> Annual Statement
          </button>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto">
        
        {/* KPI STATS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard title="Total Outstanding" value={`₹${outstandingAmount.toLocaleString()}`} subtitle="Pending Dues" icon={AlertCircle} color={outstandingAmount > 0 ? "bg-rose-500" : "bg-emerald-500"} />
          <StatCard title="Total Paid (YTD)" value="₹9,000" subtitle="Current Year" icon={CheckCircle2} color="bg-emerald-500" />
          <StatCard title="Insurance Claims" value="01" subtitle="Processing with TPA" icon={ShieldCheck} color="bg-blue-500" />
          <StatCard title="Upcoming Dues" value="00" subtitle="Next 30 Days" icon={Clock} color="bg-indigo-500" />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
          
          {/* LEFT COLUMN: Invoice Ledger (5 cols) */}
          <div className="xl:col-span-5 space-y-6">
            
            {/* Filters & Search */}
            <div className="bg-white p-4 rounded-[2rem] border border-slate-200 shadow-sm space-y-4">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" placeholder="Search by Invoice ID or Category..." 
                  value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none text-sm transition-all font-medium"
                />
              </div>
              <div className="flex gap-2 overflow-x-auto pb-1 custom-scrollbar">
                {['All', 'Unpaid', 'Paid'].map(t => (
                  <button 
                    key={t} onClick={() => setFilter(t)}
                    className={`px-5 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all shrink-0 ${
                      filter === t ? 'bg-indigo-600 text-white shadow-md' : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Ledger List */}
            <div className="bg-white rounded-[2rem] border border-slate-200 shadow-sm overflow-hidden flex flex-col min-h-[500px]">
              <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
                <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Invoice History</span>
                <span className="bg-slate-200 text-slate-600 py-0.5 px-2 rounded-full text-[10px] font-bold">{filteredInvoices.length} Records</span>
              </div>
              
              <div className="flex-1 overflow-y-auto custom-scrollbar p-3 space-y-2">
                <AnimatePresence>
                  {filteredInvoices.map(inv => {
                    const isActive = activeInvoiceId === inv.id;
                    const config = TYPE_CONFIG[inv.type];
                    const isPaid = inv.status === 'Paid';
                    const isOverdue = inv.status === 'Overdue';

                    return (
                      <motion.button
                        key={inv.id}
                        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }}
                        onClick={() => setActiveInvoiceId(inv.id)}
                        className={`w-full text-left p-4 rounded-2xl transition-all flex items-start justify-between border-2 group ${
                          isActive ? 'bg-indigo-50/50 border-indigo-600 shadow-sm ring-2 ring-indigo-50' : 'bg-white border-slate-100 hover:border-indigo-200 hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-start gap-4">
                          <div className={`p-3 rounded-xl shrink-0 transition-colors ${isActive ? 'bg-indigo-600 text-white shadow-md' : config.bg + ' ' + config.color}`}>
                            <config.icon size={20}/>
                          </div>
                          <div>
                            <h3 className={`font-black text-sm mb-0.5 ${isActive ? 'text-indigo-900' : 'text-slate-900'}`}>{inv.type}</h3>
                            <p className={`text-[10px] font-bold ${isActive ? 'text-indigo-600' : 'text-slate-500'} mb-1`}>{inv.date}</p>
                            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">{inv.id}</p>
                          </div>
                        </div>
                        <div className="text-right shrink-0 pl-2 flex flex-col justify-between items-end">
                          <p className={`font-black ${isActive ? 'text-indigo-700' : 'text-slate-800'}`}>₹{inv.amount.toLocaleString()}</p>
                          <span className={`mt-2 inline-flex items-center gap-1 px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-wider border ${
                            isPaid ? 'bg-emerald-50 text-emerald-600 border-emerald-200' : 
                            isOverdue ? 'bg-rose-50 text-rose-600 border-rose-200' : 'bg-amber-50 text-amber-600 border-amber-200'
                          }`}>
                            {isPaid ? <CheckCircle2 size={10}/> : isOverdue ? <AlertCircle size={10}/> : <Clock size={10}/>}
                            {inv.status}
                          </span>
                        </div>
                      </motion.button>
                    );
                  })}
                </AnimatePresence>

                {filteredInvoices.length === 0 && (
                  <div className="py-20 text-center text-slate-400">
                    <Receipt size={40} className="mx-auto mb-3 opacity-20" />
                    <p className="font-bold">No invoices found</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Invoice Folio & Checkout (7 cols) */}
          <div className="xl:col-span-7">
            <AnimatePresence mode="wait">
              {activeInvoice && (
                <motion.div
                  key={activeInvoice.id}
                  initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                  className="bg-white rounded-[2.5rem] border border-slate-200 shadow-xl overflow-hidden flex flex-col sticky top-8 min-h-[700px]"
                >
                  
                  {/* Folio Header */}
                  <div className="p-8 bg-slate-900 text-white relative overflow-hidden shrink-0">
                    <div className="relative z-10 flex justify-between items-start">
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <span className={`px-3 py-1 border rounded-lg text-[10px] font-black uppercase tracking-widest ${
                            activeInvoice.status === 'Paid' ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30' : 
                            activeInvoice.status === 'Overdue' ? 'bg-rose-500/20 text-rose-300 border-rose-500/30' : 'bg-amber-500/20 text-amber-300 border-amber-500/30'
                          }`}>
                            {activeInvoice.status} INVOICE
                          </span>
                          <span className="text-sm font-mono text-slate-400">{activeInvoice.id}</span>
                        </div>
                        <h2 className="text-3xl font-black mb-1">{activeInvoice.type}</h2>
                        <p className="text-slate-400 text-sm font-medium flex items-center gap-2">
                           <Building2 size={14}/> {activeInvoice.department}
                           {activeInvoice.doctor !== 'Self' && <><span className="text-slate-600">|</span> <Stethoscope size={14}/> {activeInvoice.doctor}</>}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">
                          {activeInvoice.status === 'Paid' ? 'Total Paid' : 'Amount Due'}
                        </p>
                        <p className={`text-4xl font-black drop-shadow-md ${activeInvoice.status === 'Paid' ? 'text-emerald-400' : 'text-white'}`}>
                          ₹{activeInvoice.amount.toLocaleString()}
                        </p>
                      </div>
                    </div>
                    {/* Background Graphic */}
                    <Receipt size={160} className="absolute -bottom-10 -right-10 text-white/5 rotate-12" />
                  </div>

                  {/* Body: Line Items */}
                  <div className="flex-1 p-8 overflow-y-auto bg-slate-50/50 flex flex-col">
                    
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest">Billing Summary</h3>
                      <p className="text-xs font-bold text-slate-500 flex items-center gap-1">
                        <Calendar size={14}/> Billed on: {activeInvoice.date}
                      </p>
                    </div>

                    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm mb-6">
                      <table className="w-full text-left text-sm">
                        <thead className="bg-slate-50 text-[10px] font-black uppercase text-slate-400 tracking-widest border-b border-slate-100">
                          <tr>
                            <th className="px-5 py-3">Description</th>
                            <th className="px-5 py-3 text-right">Amount</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {activeInvoice.items.map((item, idx) => (
                            <tr key={idx} className="group hover:bg-slate-50/50">
                              <td className="px-5 py-4 font-bold text-slate-800">{item.desc}</td>
                              <td className="px-5 py-4 text-right font-black text-slate-900 font-mono">₹{item.amount.toLocaleString()}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {/* STATE A: ALREADY PAID VIEW */}
                    {activeInvoice.status === 'Paid' ? (
                      <div className="mt-auto space-y-4">
                        <div className="bg-emerald-50 border border-emerald-100 p-5 rounded-2xl flex items-start gap-4">
                           <div className="p-2 bg-emerald-100 text-emerald-600 rounded-xl shrink-0 mt-0.5">
                             <CheckCircle2 size={24} />
                           </div>
                           <div>
                             <p className="text-sm font-black text-emerald-900 mb-1">Payment Successful</p>
                             <p className="text-xs text-emerald-800 font-medium mb-0.5">Paid via {activeInvoice.ref.includes('UPI') ? 'UPI' : 'Credit Card/Online'}</p>
                             <p className="text-xs text-emerald-700 font-mono">Ref: {activeInvoice.ref} • {activeInvoice.paidOn}</p>
                           </div>
                        </div>
                        <button className="w-full py-4 bg-white border border-slate-200 text-slate-700 rounded-2xl font-black text-sm shadow-sm hover:bg-slate-50 transition-all flex items-center justify-center gap-2">
                          <Download size={18}/> Download Official Receipt
                        </button>
                      </div>
                    ) : 

                    /* STATE B: UNPAID / CHECKOUT VIEW */
                    (
                      <div className="mt-auto">
                        {activeInvoice.status === 'Overdue' && (
                          <div className="mb-6 flex items-start gap-3 bg-rose-50 p-4 rounded-xl border border-rose-100">
                            <AlertCircle size={18} className="text-rose-500 shrink-0 mt-0.5" />
                            <div>
                              <p className="text-[10px] font-black text-rose-800 uppercase tracking-widest mb-0.5">Payment Overdue</p>
                              <p className="text-xs text-rose-900 font-medium">This invoice was due on {activeInvoice.dueDate}. Please clear your dues immediately.</p>
                            </div>
                          </div>
                        )}

                        <div className="p-6 border border-slate-200 bg-white rounded-3xl shadow-sm">
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Select Payment Method</p>
                          <div className="grid grid-cols-3 gap-3 mb-6">
                            {[
                              { id: 'UPI', icon: Smartphone, label: 'UPI App' },
                              { id: 'Card', icon: CreditCard, label: 'Debit/Credit' },
                              { id: 'NetBanking', icon: Banknote, label: 'Net Banking' },
                            ].map(method => (
                              <button
                                key={method.id} onClick={() => setPaymentMethod(method.id)}
                                className={`flex flex-col items-center justify-center gap-2 p-3 rounded-xl border-2 transition-all ${
                                  paymentMethod === method.id 
                                  ? 'border-indigo-600 bg-indigo-50 text-indigo-700 shadow-sm' 
                                  : 'border-slate-100 bg-slate-50 text-slate-500 hover:border-slate-200'
                                }`}
                              >
                                <method.icon size={20} />
                                <span className="text-[10px] font-black uppercase tracking-wider">{method.label}</span>
                              </button>
                            ))}
                          </div>
                          
                          <p className="text-[10px] text-slate-400 font-bold uppercase flex items-center justify-center gap-1 mb-4">
                            <ShieldCheck size={14} className="text-emerald-500"/> SSL Encrypted Gateway
                          </p>

                          <button 
                            onClick={handlePayment} disabled={isProcessing}
                            className="w-full py-4 bg-slate-900 text-white rounded-2xl font-black text-lg shadow-lg shadow-slate-900/20 hover:bg-slate-800 transition-all flex items-center justify-center gap-2 disabled:bg-slate-300 disabled:shadow-none"
                          >
                            {isProcessing ? (
                              <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            ) : (
                              <>Pay ₹{activeInvoice.amount.toLocaleString()} Now <ArrowRight size={20}/></>
                            )}
                          </button>
                        </div>
                      </div>
                    )}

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

export default BillingPayments;