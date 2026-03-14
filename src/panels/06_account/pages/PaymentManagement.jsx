import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Banknote, CreditCard, Smartphone, RefreshCcw, 
  Search, Filter, CheckCircle2, AlertCircle, 
  Clock, Download, ArrowUpRight, ArrowDownRight,
  ShieldCheck, FileText, CornerUpLeft, X,
  User, Calendar, Receipt
} from 'lucide-react';

// --- Mock Data ---
const TRANSACTIONS = [
  { id: 'TXN-9092', patient: 'Vikram Malhotra', uhid: 'UHID-3391', amount: 45000, method: 'Card', status: 'Success', date: 'Mar 14, 10:30 AM', ref: 'CRD-XXXX-4421', type: 'IPD Advance' },
  { id: 'TXN-9093', patient: 'Ananya Joshi', uhid: 'UHID-7721', amount: 850, method: 'UPI', status: 'Success', date: 'Mar 14, 11:15 AM', ref: 'UPI-882910293', type: 'OPD Consult' },
  { id: 'TXN-9088', patient: 'David D Souza', uhid: 'UHID-2204', amount: 3240, method: 'Cash', status: 'Refunded', date: 'Mar 13, 02:45 PM', ref: 'REC-0091', type: 'Pharmacy' },
  { id: 'TXN-9094', patient: 'Sarah Williams', uhid: 'UHID-1056', amount: 12500, method: 'Card', status: 'Success', date: 'Mar 14, 12:00 PM', ref: 'CRD-XXXX-9011', type: 'Lab & Diagnostics' },
  { id: 'TXN-9095', patient: 'Rajesh Kumar', uhid: 'UHID-8842', amount: 1500, method: 'UPI', status: 'Failed', date: 'Mar 14, 12:30 PM', ref: 'UPI-ERR-091', type: 'OPD Consult' },
  { id: 'TXN-9085', patient: 'Smriti Irani', uhid: 'UHID-1120', amount: 8000, method: 'Cash', status: 'Success', date: 'Mar 13, 11:00 AM', ref: 'REC-0088', type: 'IPD Settlement' },
];

const METHOD_CONFIG = {
  'Cash': { icon: Banknote, color: 'text-emerald-600', bg: 'bg-emerald-50' },
  'Card': { icon: CreditCard, color: 'text-indigo-600', bg: 'bg-indigo-50' },
  'UPI': { icon: Smartphone, color: 'text-blue-600', bg: 'bg-blue-50' },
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

const PaymentManagement = () => {
  const [filter, setFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTxnId, setActiveTxnId] = useState(null);
  const [isRefunding, setIsRefunding] = useState(false);
  const [refundReason, setRefundReason] = useState('');

  const activeTxn = useMemo(() => TRANSACTIONS.find(t => t.id === activeTxnId), [activeTxnId]);

  const filteredTxns = useMemo(() => {
    return TRANSACTIONS.filter(t => {
      const matchesSearch = t.patient.toLowerCase().includes(searchQuery.toLowerCase()) || t.id.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesFilter = filter === 'All' || t.status === filter || t.method === filter;
      return matchesSearch && matchesFilter;
    });
  }, [searchQuery, filter]);

  const handleProcessRefund = (e) => {
    e.preventDefault();
    if(!refundReason) return;
    
    // In a real app, this would trigger an API call.
    alert(`Refund of ₹${activeTxn.amount} initiated for ${activeTxn.id}. Reason: ${refundReason}`);
    setIsRefunding(false);
    setRefundReason('');
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 max-w-[1400px] mx-auto">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Payment & Refunds</h1>
          <p className="text-slate-500 text-sm font-medium mt-1">Track transactions, manage payment modes, and process secure refunds.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-5 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl text-sm font-bold hover:bg-slate-50 transition-colors shadow-sm flex items-center gap-2">
            <Download size={18} /> EOD Settlement
          </button>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto">
        
        {/* KPI STATS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard title="UPI Collections" value="₹ 1.2L" subtitle="Digital Payments" icon={Smartphone} color="bg-blue-500" />
          <StatCard title="Card Swipes" value="₹ 3.4L" subtitle="POS Terminals" icon={CreditCard} color="bg-indigo-500" />
          <StatCard title="Cash in Hand" value="₹ 45,500" subtitle="Vault Balance" icon={Banknote} color="bg-emerald-500" />
          <StatCard title="Refunds Issued" value="₹ 12,400" subtitle="3 Transactions" icon={RefreshCcw} color="bg-rose-500" />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
          
          {/* LEFT COLUMN: Transaction Ledger (7 cols) */}
          <div className="xl:col-span-7 space-y-6">
            
            {/* Toolbar */}
            <div className="bg-white p-4 rounded-[2rem] border border-slate-200 shadow-sm flex flex-col lg:flex-row justify-between items-center gap-4">
              <div className="relative w-full lg:w-72">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" placeholder="Search TXN ID or Patient..." 
                  value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none text-sm transition-all font-medium"
                />
              </div>
              <div className="flex gap-2 overflow-x-auto pb-1 custom-scrollbar w-full lg:w-auto">
                {['All', 'Success', 'Refunded', 'Cash', 'Card', 'UPI'].map(t => (
                  <button 
                    key={t} onClick={() => setFilter(t)}
                    className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all shrink-0 ${
                      filter === t ? 'bg-indigo-600 text-white shadow-md' : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Transaction List */}
            <div className="bg-white rounded-[2rem] border border-slate-200 shadow-sm overflow-hidden flex flex-col min-h-[600px]">
              <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
                <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Transaction History</span>
                <span className="bg-slate-200 text-slate-600 py-0.5 px-2 rounded-full text-[10px] font-bold">Showing {filteredTxns.length} Results</span>
              </div>
              
              <div className="flex-1 overflow-y-auto custom-scrollbar">
                <table className="w-full text-left text-sm">
                  <tbody className="divide-y divide-slate-50">
                    <AnimatePresence>
                      {filteredTxns.map(txn => {
                        const isActive = activeTxnId === txn.id;
                        const MethodIcon = METHOD_CONFIG[txn.method].icon;
                        
                        return (
                          <motion.tr
                            key={txn.id}
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                            onClick={() => setActiveTxnId(txn.id)}
                            className={`group cursor-pointer transition-colors ${
                              isActive ? 'bg-indigo-50/50' : 'hover:bg-slate-50'
                            }`}
                          >
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-4">
                                <div className={`p-3 rounded-xl flex items-center justify-center shrink-0 transition-all ${
                                  isActive ? 'bg-indigo-600 text-white shadow-md' : METHOD_CONFIG[txn.method].bg + ' ' + METHOD_CONFIG[txn.method].color
                                }`}>
                                  <MethodIcon size={20}/>
                                </div>
                                <div>
                                  <h3 className={`font-black text-sm ${isActive ? 'text-indigo-900' : 'text-slate-900'}`}>
                                    {txn.patient}
                                  </h3>
                                  <p className="text-[10px] text-slate-400 font-bold mt-0.5">{txn.id} • {txn.type}</p>
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <p className={`font-black text-base ${isActive ? 'text-indigo-700' : 'text-slate-800'}`}>
                                ₹{txn.amount.toLocaleString()}
                              </p>
                              <p className="text-[10px] text-slate-400 font-bold uppercase mt-0.5">{txn.date}</p>
                            </td>
                            <td className="px-6 py-4 text-right">
                              <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[9px] font-black uppercase tracking-wider border ${
                                txn.status === 'Success' ? 'bg-emerald-50 text-emerald-600 border-emerald-200' : 
                                txn.status === 'Refunded' ? 'bg-rose-50 text-rose-600 border-rose-200' : 
                                'bg-slate-100 text-slate-500 border-slate-200'
                              }`}>
                                {txn.status === 'Success' ? <CheckCircle2 size={10}/> : txn.status === 'Refunded' ? <CornerUpLeft size={10}/> : <AlertCircle size={10}/>}
                                {txn.status}
                              </span>
                            </td>
                          </motion.tr>
                        );
                      })}
                    </AnimatePresence>
                  </tbody>
                </table>
                {filteredTxns.length === 0 && (
                  <div className="py-20 text-center text-slate-400">
                     <Search size={32} className="mx-auto mb-3 opacity-20" />
                     <p className="font-bold">No transactions found</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Receipt & Refund Actions (5 cols) */}
          <div className="xl:col-span-5">
            <AnimatePresence mode="wait">
              {activeTxn ? (
                <motion.div
                  key={activeTxn.id}
                  initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                  className="bg-white rounded-[2.5rem] border border-slate-200 shadow-xl overflow-hidden flex flex-col sticky top-8"
                >
                  {/* Receipt Header */}
                  <div className="p-8 bg-slate-900 text-white relative overflow-hidden">
                    <div className="relative z-10">
                      <div className="flex justify-between items-start mb-6">
                        <span className="px-3 py-1 bg-white/10 border border-white/20 rounded-lg text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
                          <Receipt size={12}/> E-Receipt
                        </span>
                        <span className={`px-2.5 py-1 rounded text-[10px] font-black uppercase ${
                          activeTxn.status === 'Success' ? 'bg-emerald-500/20 text-emerald-300' : 
                          activeTxn.status === 'Refunded' ? 'bg-rose-500/20 text-rose-300' : 'bg-slate-500/20 text-slate-300'
                        }`}>
                          {activeTxn.status}
                        </span>
                      </div>
                      
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Amount {activeTxn.status === 'Refunded' ? 'Refunded' : 'Received'}</p>
                      <h2 className="text-5xl font-black mb-6">₹{activeTxn.amount.toLocaleString('en-IN')}</h2>
                      
                      <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-6">
                        <div>
                           <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">Payment Mode</p>
                           <p className="text-sm font-bold mt-1 flex items-center gap-2">
                             {activeTxn.method === 'UPI' ? <Smartphone size={14}/> : activeTxn.method === 'Card' ? <CreditCard size={14}/> : <Banknote size={14}/>}
                             {activeTxn.method}
                           </p>
                        </div>
                        <div>
                           <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">Reference No.</p>
                           <p className="text-sm font-mono mt-1">{activeTxn.ref}</p>
                        </div>
                      </div>
                    </div>
                    {/* Background Icon */}
                    <ShieldCheck size={160} className="absolute -bottom-10 -right-10 text-white/5 rotate-12" />
                  </div>

                  {/* Details Body */}
                  <div className="p-8 bg-slate-50/50 flex-1">
                    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm mb-6">
                      <div className="flex items-center gap-3 mb-4 border-b border-slate-100 pb-4">
                        <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg"><User size={18}/></div>
                        <div>
                          <p className="font-bold text-slate-900">{activeTxn.patient}</p>
                          <p className="text-xs text-slate-500 font-mono">{activeTxn.uhid}</p>
                        </div>
                      </div>
                      <div className="space-y-3 text-sm">
                        <div className="flex justify-between">
                          <span className="text-slate-500">Transaction ID</span>
                          <span className="font-bold text-slate-800">{activeTxn.id}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">Date & Time</span>
                          <span className="font-bold text-slate-800">{activeTxn.date}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">Billing Category</span>
                          <span className="font-bold text-slate-800">{activeTxn.type}</span>
                        </div>
                      </div>
                    </div>

                    {/* Refund Actions Area */}
                    <AnimatePresence mode="wait">
                      {activeTxn.status === 'Refunded' ? (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-4 bg-rose-50 border border-rose-200 rounded-2xl flex items-start gap-3">
                           <AlertCircle size={20} className="text-rose-600 shrink-0 mt-0.5" />
                           <div>
                             <p className="text-sm font-bold text-rose-900">Refund Already Processed</p>
                             <p className="text-xs text-rose-700 mt-1">This transaction was successfully reversed to the original payment source.</p>
                           </div>
                        </motion.div>
                      ) : activeTxn.status === 'Failed' ? (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-4 bg-slate-100 border border-slate-200 rounded-2xl text-center">
                           <p className="text-sm font-bold text-slate-600">Transaction Failed. No actions available.</p>
                        </motion.div>
                      ) : isRefunding ? (
                        <motion.form 
                          initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                          onSubmit={handleProcessRefund}
                          className="space-y-4"
                        >
                          <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Reason for Refund *</label>
                            <select 
                              required
                              value={refundReason}
                              onChange={(e) => setRefundReason(e.target.value)}
                              className="w-full p-3 bg-white border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-rose-500/20 text-sm"
                            >
                              <option value="" disabled>Select a reason...</option>
                              <option value="Billing Error / Overcharged">Billing Error / Overcharged</option>
                              <option value="Service Cancelled by Patient">Service Cancelled by Patient</option>
                              <option value="Duplicate Transaction">Duplicate Transaction</option>
                            </select>
                          </div>
                          <div className="flex gap-2">
                            <button type="button" onClick={() => setIsRefunding(false)} className="flex-1 py-3 bg-white border border-slate-200 text-slate-600 rounded-xl text-sm font-bold hover:bg-slate-50 transition-all">
                              Cancel
                            </button>
                            <button type="submit" className="flex-[2] py-3 bg-rose-600 text-white rounded-xl text-sm font-black shadow-lg shadow-rose-200 hover:bg-rose-700 transition-all">
                              Confirm Refund
                            </button>
                          </div>
                        </motion.form>
                      ) : (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                          <button 
                            onClick={() => setIsRefunding(true)}
                            className="w-full py-4 bg-white border-2 border-rose-100 text-rose-600 rounded-2xl font-black text-sm hover:bg-rose-50 hover:border-rose-200 transition-all flex items-center justify-center gap-2 group"
                          >
                            <CornerUpLeft size={18} className="group-hover:-translate-x-1 transition-transform"/> Initiate Refund
                          </button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              ) : (
                <div className="flex h-[600px] flex-col items-center justify-center bg-slate-100/50 rounded-[2.5rem] border-2 border-dashed border-slate-200 text-center p-12">
                   <FileText size={64} className="text-slate-200 mb-4" />
                   <h3 className="text-slate-400 font-bold uppercase tracking-widest">Select a Transaction</h3>
                   <p className="text-slate-300 text-sm mt-2">Click on any transaction from the ledger to view details or process a refund.</p>
                </div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </div>
  );
};

export default PaymentManagement;