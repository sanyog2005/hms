import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Receipt, Search, Filter, CreditCard, 
  Banknote, Smartphone, Printer, ShoppingBag, 
  User, Stethoscope, CheckCircle2, AlertCircle, 
  Calculator, Tag, Plus, ArrowRight, FileText
} from 'lucide-react';

// --- Mock Data ---
const BILLING_QUEUE = [
  { 
    id: 'PHM-8801', patient: 'Vikram Malhotra', uhid: 'UHID-3391', type: 'Prescription',
    doctor: 'Dr. Rahul Verma', time: '10:20 AM', status: 'Pending Payment',
    items: [
      { id: 'm1', name: 'Amoxicillin + Clavulanate 625mg', qty: 10, unitPrice: 22.50 },
      { id: 'm2', name: 'Paracetamol 650mg', qty: 9, unitPrice: 2.10 },
      { id: 'm3', name: 'Pantoprazole 40mg', qty: 5, unitPrice: 8.50 }
    ],
    discountApplied: 10 // 10% discount for registered patients
  },
  { 
    id: 'PHM-8802', patient: 'Walk-in Customer', uhid: 'N/A', type: 'Direct Sale',
    doctor: 'Self / OTC', time: '10:45 AM', status: 'Pending Payment',
    items: [
      { id: 'm4', name: 'Vitamin C 500mg (Chewable)', qty: 30, unitPrice: 3.50 },
      { id: 'm5', name: 'Cough Syrup (Dextromethorphan)', qty: 1, unitPrice: 145.00 }
    ],
    discountApplied: 0
  },
  { 
    id: 'PHM-8803', patient: 'David D Souza', uhid: 'UHID-2204', type: 'Prescription',
    doctor: 'Dr. Sarah Jenkins', time: '11:15 AM', status: 'Pending Payment',
    items: [
      { id: 'm6', name: 'Atorvastatin 40mg', qty: 30, unitPrice: 14.80 }
    ],
    discountApplied: 15 // Senior Citizen Discount
  }
];

const TAX_RATE = 0.12; // 12% Standard Pharmacy GST

// --- Sub-Components ---

const StatCard = ({ title, value, subtitle, icon: Icon, color }) => (
  <div className="bg-white p-5 rounded-[2rem] border border-slate-100 shadow-sm flex items-start gap-4 transition-all hover:shadow-md">
    <div className={`p-3 rounded-2xl ${color} bg-opacity-10 shrink-0`}>
      <Icon size={24} className={color.replace('bg-', 'text-')} />
    </div>
    <div>
      <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">{title}</p>
      <h3 className="text-3xl font-black text-slate-900">{value}</h3>
      <p className="text-[10px] text-slate-400 font-bold uppercase mt-1">{subtitle}</p>
    </div>
  </div>
);

// --- Main Page Component ---

const PharmacyBilling = () => {
  const [filter, setFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeBillId, setActiveBillId] = useState(BILLING_QUEUE[0].id);
  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [isProcessing, setIsProcessing] = useState(false);
  const [completedBills, setCompletedBills] = useState(new Set());

  const activeBill = useMemo(() => BILLING_QUEUE.find(b => b.id === activeBillId), [activeBillId]);

  const filteredQueue = useMemo(() => {
    return BILLING_QUEUE.filter(b => !completedBills.has(b.id)).filter(b => {
      const matchesSearch = b.patient.toLowerCase().includes(searchQuery.toLowerCase()) || b.id.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesFilter = filter === 'All' || b.type === filter;
      return matchesSearch && matchesFilter;
    });
  }, [searchQuery, filter, completedBills]);

  // Financial Math Engine
  const billMath = useMemo(() => {
    if (!activeBill) return null;
    const subtotal = activeBill.items.reduce((sum, item) => sum + (item.qty * item.unitPrice), 0);
    const discountAmount = (subtotal * activeBill.discountApplied) / 100;
    const preTaxTotal = subtotal - discountAmount;
    const taxAmount = preTaxTotal * TAX_RATE;
    const netTotal = preTaxTotal + taxAmount;

    return {
      subtotal: subtotal.toFixed(2),
      discountAmount: discountAmount.toFixed(2),
      taxAmount: taxAmount.toFixed(2),
      netTotal: Math.round(netTotal).toFixed(2) // Rounding off to nearest Rupee
    };
  }, [activeBill]);

  const handlePayment = (e) => {
    e.preventDefault();
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      const newCompleted = new Set(completedBills);
      newCompleted.add(activeBillId);
      setCompletedBills(newCompleted);
      setActiveBillId(null);
      alert(`Payment of ₹${billMath.netTotal} collected successfully via ${paymentMethod}. Receipt generated.`);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 max-w-[1400px] mx-auto">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Point of Sale (POS)</h1>
          <p className="text-slate-500 text-sm font-medium mt-1">Process packed prescriptions, apply taxes/discounts, and generate final receipts.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-bold shadow-md shadow-indigo-200 hover:bg-indigo-700 transition-all flex items-center gap-2">
            <Plus size={18} /> New Direct Sale (OTC)
          </button>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto">
        
        {/* KPI STATS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard title="Awaiting Payment" value={filteredQueue.length} subtitle="Packed Orders" icon={ShoppingBag} color="bg-amber-500" />
          <StatCard title="Today's Sales" value="₹ 45,240" subtitle="Total Revenue" icon={Calculator} color="bg-emerald-500" />
          <StatCard title="Digital Payments" value="68%" subtitle="UPI / Card Usage" icon={Smartphone} color="bg-blue-500" />
          <StatCard title="Discounts Given" value="₹ 2,140" subtitle="Patient Savings" icon={Tag} color="bg-indigo-500" />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
          
          {/* LEFT COLUMN: Billing Queue (5 cols) */}
          <div className="xl:col-span-5 space-y-6">
            
            {/* Filters & Search */}
            <div className="bg-white p-4 rounded-[2rem] border border-slate-200 shadow-sm space-y-4">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" placeholder="Search Bill No or Patient Name..." 
                  value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none text-sm transition-all font-medium"
                />
              </div>
              <div className="flex gap-2 overflow-x-auto pb-1 custom-scrollbar">
                {['All', 'Prescription', 'Direct Sale'].map(t => (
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

            {/* Queue List */}
            <div className="bg-white rounded-[2rem] border border-slate-200 shadow-sm overflow-hidden flex flex-col min-h-[500px]">
              <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
                <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Pending Bills</span>
                <span className="bg-indigo-100 text-indigo-700 py-0.5 px-2 rounded-full text-[10px] font-bold">{filteredQueue.length} Active</span>
              </div>
              
              <div className="flex-1 overflow-y-auto custom-scrollbar p-3 space-y-2">
                <AnimatePresence>
                  {filteredQueue.map(bill => {
                    const isActive = activeBillId === bill.id;
                    const isWalkIn = bill.type === 'Direct Sale';
                    return (
                      <motion.button
                        key={bill.id}
                        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }}
                        onClick={() => setActiveBillId(bill.id)}
                        className={`w-full text-left p-4 rounded-2xl transition-all flex items-start justify-between border-2 group ${
                          isActive ? 'bg-indigo-50/50 border-indigo-600 shadow-sm ring-2 ring-indigo-50' : 'bg-white border-slate-100 hover:border-indigo-200 hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-start gap-4">
                          <div className={`p-3 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                            isActive ? 'bg-indigo-600 text-white shadow-md' : 
                            isWalkIn ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-500'
                          }`}>
                            {isWalkIn ? <ShoppingBag size={20}/> : <Receipt size={20}/>}
                          </div>
                          <div>
                            <h3 className={`font-black text-sm mb-0.5 ${isActive ? 'text-indigo-900' : 'text-slate-900'}`}>{bill.patient}</h3>
                            <p className={`text-[10px] font-bold uppercase tracking-wider ${isActive ? 'text-indigo-600' : 'text-slate-500'} mb-1`}>{bill.type}</p>
                            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">{bill.id} • {bill.items.length} Items</p>
                          </div>
                        </div>
                        <div className="text-right shrink-0 pl-2">
                          <span className={`inline-block mb-2 px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-wider border ${
                            isActive ? 'bg-amber-500 text-white border-amber-500' : 'bg-amber-50 text-amber-600 border-amber-200'
                          }`}>
                            Pay Now
                          </span>
                          <p className={`text-[10px] font-bold ${isActive ? 'text-indigo-400' : 'text-slate-400'}`}>{bill.time}</p>
                        </div>
                      </motion.button>
                    );
                  })}
                </AnimatePresence>

                {filteredQueue.length === 0 && (
                  <div className="py-20 text-center text-slate-400">
                    <CheckCircle2 size={40} className="mx-auto mb-3 opacity-20 text-emerald-500" />
                    <p className="font-bold text-slate-600">All Caught Up!</p>
                    <p className="text-xs mt-1">No pending bills at the checkout counter.</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: POS Folio Workspace (7 cols) */}
          <div className="xl:col-span-7">
            <AnimatePresence mode="wait">
              {activeBill ? (
                <motion.div
                  key={activeBill.id}
                  initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                  className="bg-white rounded-[2.5rem] border border-slate-200 shadow-xl overflow-hidden flex flex-col sticky top-8"
                >
                  {/* Folio Header */}
                  <div className="p-8 bg-slate-900 text-white relative overflow-hidden">
                    <div className="relative z-10 flex justify-between items-start">
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <span className={`px-3 py-1 border rounded-lg text-[10px] font-black uppercase tracking-widest ${
                            activeBill.type === 'Direct Sale' ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30' : 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30'
                          }`}>
                            {activeBill.type.toUpperCase()} INVOICE
                          </span>
                          <span className="text-sm font-mono text-slate-400">{activeBill.id}</span>
                        </div>
                        <h2 className="text-3xl font-black mb-1">{activeBill.patient}</h2>
                        <p className="text-slate-400 text-sm font-medium flex items-center gap-2">
                           <User size={14}/> {activeBill.uhid}
                           <span className="text-slate-600">|</span> 
                           <Stethoscope size={14}/> {activeBill.doctor}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Net Payable</p>
                        <p className="text-4xl font-black text-emerald-400 drop-shadow-md">₹{billMath.netTotal}</p>
                      </div>
                    </div>
                    {/* Background Graphic */}
                    <Calculator size={160} className="absolute -bottom-10 -right-10 text-white/5 rotate-12" />
                  </div>

                  {/* Folio Body: Itemized Medicines */}
                  <div className="flex-1 p-8 overflow-y-auto bg-slate-50/50">
                    <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest mb-4">Itemized Cart</h3>

                    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm mb-6">
                      <table className="w-full text-left text-sm">
                        <thead className="bg-slate-50 text-[10px] font-black uppercase text-slate-400 tracking-widest border-b border-slate-100">
                          <tr>
                            <th className="px-5 py-3">Medicine Description</th>
                            <th className="px-5 py-3 text-center">Qty</th>
                            <th className="px-5 py-3 text-right">Unit Price</th>
                            <th className="px-5 py-3 text-right">Amount</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {activeBill.items.map((item) => (
                            <tr key={item.id} className="group hover:bg-slate-50/50">
                              <td className="px-5 py-4 font-bold text-slate-800">{item.name}</td>
                              <td className="px-5 py-4 text-center text-slate-600 font-medium">{item.qty}</td>
                              <td className="px-5 py-4 text-right text-slate-500 font-mono">₹{item.unitPrice.toFixed(2)}</td>
                              <td className="px-5 py-4 text-right font-black text-slate-900 font-mono">₹{(item.qty * item.unitPrice).toFixed(2)}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {/* Financial Math block */}
                    <div className="bg-slate-100 p-6 rounded-3xl space-y-3 font-mono text-sm">
                       <div className="flex justify-between font-bold text-slate-600">
                         <span>Gross Subtotal</span>
                         <span>₹{billMath.subtotal}</span>
                       </div>
                       
                       {activeBill.discountApplied > 0 && (
                         <div className="flex justify-between font-bold text-emerald-600">
                           <span className="flex items-center gap-1"><Tag size={14}/> Discount ({activeBill.discountApplied}%)</span>
                           <span>- ₹{billMath.discountAmount}</span>
                         </div>
                       )}
                       
                       <div className="flex justify-between font-bold text-slate-600">
                         <span>GST (CGST + SGST @ {TAX_RATE * 100}%)</span>
                         <span>+ ₹{billMath.taxAmount}</span>
                       </div>
                       
                       <div className="h-px bg-slate-200 my-2" />
                       
                       <div className="flex justify-between text-xl font-black text-slate-900">
                         <span className="font-sans uppercase tracking-widest text-sm self-end pb-1">Total Rounded</span>
                         <span>₹{billMath.netTotal}</span>
                       </div>
                    </div>
                  </div>

                  {/* Payment Collection */}
                  <div className="p-6 border-t border-slate-100 bg-white">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Payment Method</p>
                    <div className="grid grid-cols-3 gap-3 mb-6">
                      {[
                        { id: 'UPI', icon: Smartphone, label: 'UPI / QR' },
                        { id: 'Card', icon: CreditCard, label: 'Card POS' },
                        { id: 'Cash', icon: Banknote, label: 'Cash' },
                      ].map(method => (
                        <button
                          key={method.id}
                          onClick={() => setPaymentMethod(method.id)}
                          className={`flex flex-col items-center justify-center gap-2 p-3 rounded-xl border-2 transition-all ${
                            paymentMethod === method.id 
                            ? 'border-indigo-600 bg-indigo-50 text-indigo-700 shadow-sm scale-105' 
                            : 'border-slate-100 bg-slate-50 text-slate-500 hover:border-slate-200'
                          }`}
                        >
                          <method.icon size={20} />
                          <span className="text-[10px] font-black uppercase">{method.label}</span>
                        </button>
                      ))}
                    </div>
                    
                    <div className="flex gap-3">
                      <button className="px-5 py-4 bg-slate-100 text-slate-600 rounded-2xl font-black text-sm hover:bg-slate-200 transition-all flex items-center justify-center gap-2">
                        <Printer size={18} /> Print Estimate
                      </button>
                      <button 
                        onClick={handlePayment}
                        disabled={isProcessing}
                        className="flex-1 py-4 bg-emerald-600 text-white rounded-2xl font-black text-lg shadow-lg shadow-emerald-200 hover:bg-emerald-700 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:transform-none"
                      >
                        {isProcessing ? (
                          <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : (
                          <><CheckCircle2 size={20}/> Collect ₹{billMath.netTotal}</>
                        )}
                      </button>
                    </div>
                  </div>

                </motion.div>
              ) : (
                <div className="flex h-[700px] flex-col items-center justify-center bg-slate-100/50 rounded-[2.5rem] border-2 border-dashed border-slate-200 text-center p-12">
                   <FileText size={64} className="text-slate-200 mb-4" />
                   <h3 className="text-slate-400 font-bold uppercase tracking-widest">No Order Selected</h3>
                   <p className="text-slate-300 text-sm mt-2">Select a packed prescription or direct sale from the queue to process payment.</p>
                </div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </div>
  );
};

export default PharmacyBilling;