import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Receipt, Search, Filter, CreditCard, 
  Printer, ArrowRight, Stethoscope, Bed, 
  Pill, FileText, CheckCircle2, AlertCircle, 
  Building2, User, Clock, Banknote, 
  ShieldCheck, Download, Microscope
} from 'lucide-react';

// --- Mock Data ---
const BILLING_QUEUE = [
  { id: 'BL-9021', patient: 'Vikram Malhotra', uhid: 'UHID-3391', type: 'IPD', amount: 145000, status: 'Discharge Pending', date: 'Mar 14, 10:30 AM', items: 24 },
  { id: 'BL-9022', patient: 'Ananya Joshi', uhid: 'UHID-7721', type: 'OPD', amount: 850, status: 'Unpaid', date: 'Mar 14, 11:15 AM', items: 1 },
  { id: 'BL-9025', patient: 'Smriti Irani', uhid: 'UHID-1120', type: 'Lab', amount: 4500, status: 'Unpaid', date: 'Mar 14, 11:30 AM', items: 3 },
  { id: 'BL-9023', patient: 'David D Souza', uhid: 'UHID-2204', type: 'Pharmacy', amount: 3240, status: 'Unpaid', date: 'Mar 14, 11:45 AM', items: 5 },
  { id: 'BL-9018', patient: 'Sarah Williams', uhid: 'UHID-1056', type: 'IPD', amount: 88500, status: 'Partial Paid', date: 'Mar 13, 04:00 PM', items: 18 },
  { id: 'BL-9026', patient: 'Rajesh Kumar', uhid: 'UHID-8842', type: 'Lab', amount: 1200, status: 'Unpaid', date: 'Mar 14, 12:15 PM', items: 2 },
];

// Complex Folio Details mapped by ID for demonstration
const FOLIO_DETAILS = {
  'BL-9021': { // IPD
    patient: 'Vikram Malhotra', uhid: 'UHID-3391', context: 'Surgical ICU | Admitted: Mar 10',
    items: [
      { name: 'Room & Nursing Charges', amount: 40000, details: '4 Days @ ₹10,000/day' },
      { name: 'Surgical Procedures', amount: 65000, details: 'Appendectomy (Dr. Vikram Das)' },
      { name: 'Doctor Visits & Consults', amount: 8000, details: '4 Visits @ ₹2,000/visit' },
      { name: 'Pharmacy & Consumables', amount: 22500, details: 'Medications, IV fluids, surgical kits' },
      { name: 'Laboratory & Diagnostics', amount: 9500, details: 'Blood Panel, Ultrasound' },
    ],
    subtotal: 145000, discount: 5000, advancePaid: 50000,
  },
  'BL-9022': { // OPD
    patient: 'Ananya Joshi', uhid: 'UHID-7721', context: 'Dr. Rahul Verma (Neurology)',
    items: [
      { name: 'Initial Consultation Fee', amount: 850, details: 'Valid for 7 days' }
    ],
    subtotal: 850, discount: 0, advancePaid: 0,
  },
  'BL-9025': { // Lab
    patient: 'Smriti Irani', uhid: 'UHID-1120', context: 'Referred by: Dr. Sarah Jenkins',
    items: [
      { name: 'Comprehensive Metabolic Panel (CMP)', amount: 1800, details: 'Fasting Required' },
      { name: 'Lipid Profile', amount: 1200, details: 'Blood Sample' },
      { name: 'Thyroid Panel', amount: 1500, details: 'Blood Sample' },
    ],
    subtotal: 4500, discount: 500, advancePaid: 0,
  },
  'BL-9023': { // Pharmacy
    patient: 'David D Souza', uhid: 'UHID-2204', context: 'Prescription: RX-9901',
    items: [
      { name: 'Atorvastatin 40mg', amount: 850, details: '30 Tablets' },
      { name: 'Aspirin 75mg', amount: 140, details: '30 Tablets' },
      { name: 'Insulin Glargine Vials', amount: 2250, details: '2 Vials' },
    ],
    subtotal: 3240, discount: 240, advancePaid: 0,
  },
  'BL-9018': { // IPD 2
    patient: 'Sarah Williams', uhid: 'UHID-1056', context: 'General Ward | Admitted: Mar 11',
    items: [
      { name: 'Room & Nursing Charges', amount: 24000, details: '3 Days @ ₹8,000/day' },
      { name: 'Medical Management', amount: 45000, details: 'Treatment protocols' },
      { name: 'Diagnostics', amount: 19500, details: 'MRI Scan, Daily Bloods' },
    ],
    subtotal: 88500, discount: 0, advancePaid: 20000,
  },
  'BL-9026': { // Lab 2
    patient: 'Rajesh Kumar', uhid: 'UHID-8842', context: 'Self-Walk-in',
    items: [
      { name: 'HbA1c (Glycated Hemoglobin)', amount: 700, details: 'Blood Sample' },
      { name: 'Urine Routine', amount: 500, details: 'Urine Sample' },
    ],
    subtotal: 1200, discount: 0, advancePaid: 0,
  }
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

const BillingManagement = () => {
  const [filterType, setFilterType] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeBillId, setActiveBillId] = useState(BILLING_QUEUE[0].id);
  const [paymentMethod, setPaymentMethod] = useState('Card');
  const [isProcessing, setIsProcessing] = useState(false);

  const activeBillContext = useMemo(() => BILLING_QUEUE.find(b => b.id === activeBillId), [activeBillId]);
  const activeFolio = activeBillContext ? FOLIO_DETAILS[activeBillId] : null;

  const filteredQueue = useMemo(() => {
    return BILLING_QUEUE.filter(b => {
      const matchesSearch = b.patient.toLowerCase().includes(searchQuery.toLowerCase()) || b.id.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesFilter = filterType === 'All' || b.type === filterType;
      return matchesSearch && matchesFilter;
    });
  }, [searchQuery, filterType]);

  const totalDue = activeFolio ? (activeFolio.subtotal - activeFolio.discount - activeFolio.advancePaid) : 0;

  const handlePayment = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      alert(`Payment of ₹${totalDue.toLocaleString('en-IN')} processed successfully via ${paymentMethod}.`);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 max-w-[1400px] mx-auto">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Central Billing</h1>
          <p className="text-slate-500 text-sm font-medium mt-1">Manage OPD, IPD, Pharmacy, and Diagnostics settlements.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-5 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl text-sm font-bold hover:bg-slate-50 transition-colors shadow-sm flex items-center gap-2">
            <Download size={18} /> Daily Report
          </button>
          <button className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-bold hover:bg-indigo-700 transition-colors shadow-md shadow-indigo-200 flex items-center gap-2">
            <Receipt size={18} /> Manual Invoice
          </button>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto">
        
        {/* KPI STATS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard title="IPD Unsettled" value="₹ 4.2L" subtitle="12 Discharges Pending" icon={Bed} color="bg-indigo-500" />
          <StatCard title="OPD Collections" value="₹ 45,500" subtitle="Today's Realized" icon={Stethoscope} color="bg-emerald-500" />
          <StatCard title="Lab & Pharmacy" value="₹ 2.1L" subtitle="Combined Diagnostics/Meds" icon={Microscope} color="bg-teal-500" />
          <StatCard title="Pending Approvals" value="03" subtitle="TPA / Insurance" icon={ShieldCheck} color="bg-amber-500" />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
          
          {/* LEFT COLUMN: Billing Queue (5 cols) */}
          <div className="xl:col-span-5 space-y-6">
            
            {/* Filters & Search */}
            <div className="bg-white p-4 rounded-[2rem] border border-slate-200 shadow-sm space-y-4">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" placeholder="Search Bill No, Patient Name..." 
                  value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none text-sm transition-all font-medium"
                />
              </div>
              <div className="flex gap-2 overflow-x-auto pb-1 custom-scrollbar">
                {['All', 'OPD', 'IPD', 'Lab', 'Pharmacy'].map(t => (
                  <button 
                    key={t} onClick={() => setFilterType(t)}
                    className={`px-5 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all shrink-0 flex items-center gap-2 ${
                      filterType === t ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200' : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
                    }`}
                  >
                    {t === 'OPD' && <Stethoscope size={14}/>}
                    {t === 'IPD' && <Bed size={14}/>}
                    {t === 'Lab' && <Microscope size={14}/>}
                    {t === 'Pharmacy' && <Pill size={14}/>}
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Queue List */}
            <div className="bg-white rounded-[2rem] border border-slate-200 shadow-sm overflow-hidden flex flex-col min-h-[500px]">
              <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
                <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Pending Bills Queue</span>
                <span className="bg-indigo-100 text-indigo-700 py-0.5 px-2 rounded-full text-[10px] font-bold">{filteredQueue.length} Active</span>
              </div>
              
              <div className="flex-1 overflow-y-auto custom-scrollbar p-3 space-y-2">
                <AnimatePresence>
                  {filteredQueue.map(bill => {
                    const isActive = activeBillId === bill.id;
                    return (
                      <motion.button
                        key={bill.id}
                        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }}
                        onClick={() => setActiveBillId(bill.id)}
                        className={`w-full text-left p-4 rounded-2xl transition-all flex items-start justify-between border-2 group ${
                          isActive ? 'bg-white border-indigo-600 shadow-lg shadow-indigo-100 ring-4 ring-indigo-50' : 'bg-white border-slate-100 hover:border-indigo-200 hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-start gap-4">
                          <div className={`p-3 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                            isActive ? 'bg-indigo-600 text-white' : 
                            bill.type === 'IPD' ? 'bg-rose-50 text-rose-600' :
                            bill.type === 'OPD' ? 'bg-emerald-50 text-emerald-600' : 
                            bill.type === 'Lab' ? 'bg-teal-50 text-teal-600' :
                            'bg-blue-50 text-blue-600'
                          }`}>
                            {bill.type === 'IPD' ? <Bed size={20}/> : 
                             bill.type === 'OPD' ? <Stethoscope size={20}/> : 
                             bill.type === 'Lab' ? <Microscope size={20}/> : 
                             <Pill size={20}/>}
                          </div>
                          <div>
                            <h3 className={`font-black text-sm ${isActive ? 'text-indigo-900' : 'text-slate-900'}`}>{bill.patient}</h3>
                            <div className="flex items-center gap-2 mt-0.5">
                              <p className={`text-[10px] font-bold ${isActive ? 'text-indigo-500' : 'text-slate-400'}`}>{bill.id}</p>
                              <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                              <p className={`text-[10px] font-bold ${isActive ? 'text-indigo-400' : 'text-slate-400'}`}>{bill.type}</p>
                            </div>
                            <span className={`inline-block mt-2 px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-wider border ${
                              bill.status.includes('Paid') ? 'bg-emerald-50 text-emerald-600 border-emerald-200' : 'bg-amber-50 text-amber-600 border-amber-200'
                            }`}>
                              {bill.status}
                            </span>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className={`font-black text-lg ${isActive ? 'text-indigo-600' : 'text-slate-800'}`}>₹{bill.amount.toLocaleString()}</p>
                          <p className={`text-[10px] font-bold ${isActive ? 'text-indigo-400' : 'text-slate-400'}`}>{bill.date.split(',')[0]}</p>
                        </div>
                      </motion.button>
                    );
                  })}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Interactive Folio (7 cols) */}
          <div className="xl:col-span-7">
            <AnimatePresence mode="wait">
              {activeFolio ? (
                <motion.div
                  key={activeBillId}
                  initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                  className="bg-white rounded-[2.5rem] border border-slate-200 shadow-xl overflow-hidden flex flex-col min-h-[700px] sticky top-8"
                >
                  {/* Folio Header */}
                  <div className="p-8 bg-slate-900 text-white relative overflow-hidden">
                    <div className="relative z-10 flex justify-between items-start">
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <span className={`px-3 py-1 border rounded-lg text-[10px] font-black uppercase tracking-widest ${
                            activeBillContext.type === 'IPD' ? 'bg-rose-500/20 text-rose-300 border-rose-500/30' :
                            activeBillContext.type === 'OPD' ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30' :
                            activeBillContext.type === 'Lab' ? 'bg-teal-500/20 text-teal-300 border-teal-500/30' :
                            'bg-blue-500/20 text-blue-300 border-blue-500/30'
                          }`}>
                            {activeBillContext.type} FINAL BILL
                          </span>
                          <span className="text-sm font-mono text-slate-400">{activeBillId}</span>
                        </div>
                        <h2 className="text-3xl font-black mb-1">{activeFolio.patient}</h2>
                        <p className="text-slate-400 text-sm font-medium flex items-center gap-2">
                           <User size={14}/> {activeFolio.uhid}
                           {activeFolio.context && <><span className="text-slate-600">|</span> <span className="flex items-center gap-1"><Building2 size={14}/> {activeFolio.context}</span></>}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Total Due</p>
                        <p className="text-4xl font-black text-emerald-400 drop-shadow-md">₹{totalDue.toLocaleString('en-IN')}</p>
                      </div>
                    </div>
                    {/* Background Graphic based on Type */}
                    {activeBillContext.type === 'IPD' && <Bed size={160} className="absolute -bottom-10 -right-10 text-white/5 rotate-12" />}
                    {activeBillContext.type === 'OPD' && <Stethoscope size={160} className="absolute -bottom-10 -right-10 text-white/5 rotate-12" />}
                    {activeBillContext.type === 'Lab' && <Microscope size={160} className="absolute -bottom-10 -right-10 text-white/5 rotate-12" />}
                    {activeBillContext.type === 'Pharmacy' && <Pill size={160} className="absolute -bottom-10 -right-10 text-white/5 rotate-12" />}
                  </div>

                  {/* Folio Body: Itemized Charges */}
                  <div className="flex-1 p-8 overflow-y-auto bg-slate-50/50">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest">Charge Summary</h3>
                      <button className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1">
                        View Detailed Log <ArrowRight size={14}/>
                      </button>
                    </div>

                    <div className="space-y-4 mb-8">
                      {activeFolio.items.map((item, idx) => (
                        <div key={idx} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex justify-between items-center group hover:border-indigo-200 transition-colors">
                          <div>
                            <h4 className="font-bold text-slate-900 text-sm">{item.name}</h4>
                            <p className="text-xs text-slate-500 font-medium mt-0.5">{item.details}</p>
                          </div>
                          <p className="font-black text-slate-800">₹{item.amount.toLocaleString('en-IN')}</p>
                        </div>
                      ))}
                    </div>

                    {/* Financial Math */}
                    <div className="bg-slate-100 p-6 rounded-3xl space-y-3">
                       <div className="flex justify-between text-sm font-bold text-slate-600">
                         <span>Gross Subtotal</span>
                         <span>₹{activeFolio.subtotal.toLocaleString('en-IN')}</span>
                       </div>
                       {activeFolio.discount > 0 && (
                         <div className="flex justify-between text-sm font-bold text-emerald-600">
                           <span>Discount Applied</span>
                           <span>- ₹{activeFolio.discount.toLocaleString('en-IN')}</span>
                         </div>
                       )}
                       {activeFolio.advancePaid > 0 && (
                         <div className="flex justify-between text-sm font-bold text-blue-600">
                           <span>Advance Paid (At Admission)</span>
                           <span>- ₹{activeFolio.advancePaid.toLocaleString('en-IN')}</span>
                         </div>
                       )}
                       <div className="h-px bg-slate-200 my-2" />
                       <div className="flex justify-between text-lg font-black text-slate-900">
                         <span>Net Payable Amount</span>
                         <span>₹{totalDue.toLocaleString('en-IN')}</span>
                       </div>
                    </div>
                  </div>

                  {/* Folio Footer: Payment Collection */}
                  <div className="p-6 border-t border-slate-100 bg-white">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Select Payment Mode</p>
                    <div className="grid grid-cols-4 gap-3 mb-6">
                      {[
                        { id: 'Card', icon: CreditCard },
                        { id: 'UPI', icon: Banknote },
                        { id: 'Cash', icon: Banknote },
                        { id: 'TPA', icon: ShieldCheck },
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
                          <method.icon size={18} />
                          <span className="text-[10px] font-black uppercase">{method.id}</span>
                        </button>
                      ))}
                    </div>
                    
                    <div className="flex gap-3">
                      <button className="px-6 py-4 bg-slate-100 text-slate-600 rounded-2xl font-black text-sm hover:bg-slate-200 transition-all flex items-center justify-center gap-2">
                        <Printer size={18} /> Print Proforma
                      </button>
                      <button 
                        onClick={handlePayment}
                        disabled={isProcessing}
                        className="flex-1 py-4 bg-emerald-600 text-white rounded-2xl font-black text-lg shadow-lg shadow-emerald-200 hover:bg-emerald-700 hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:transform-none"
                      >
                        {isProcessing ? (
                          <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : (
                          <>Collect ₹{totalDue.toLocaleString('en-IN')} <ArrowRight size={20}/></>
                        )}
                      </button>
                    </div>
                  </div>

                </motion.div>
              ) : (
                <div className="flex h-[700px] flex-col items-center justify-center bg-slate-100/50 rounded-[2.5rem] border-2 border-dashed border-slate-200 text-center p-12">
                   <FileText size={64} className="text-slate-200 mb-4" />
                   <h3 className="text-slate-400 font-bold uppercase tracking-widest">No Folio Selected</h3>
                   <p className="text-slate-300 text-sm mt-2">Select an active bill from the queue to process settlement.</p>
                </div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </div>
  );
};

export default BillingManagement;