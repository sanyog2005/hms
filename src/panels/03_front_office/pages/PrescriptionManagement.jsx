import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Pill, Search, Filter, CheckCircle2, 
  Clock, User, Stethoscope, Printer, 
  ChevronRight, ArrowLeft, PackageCheck,
  AlertCircle, ClipboardList, Info, Trash2,FileText
} from 'lucide-react';

// --- Mock Data ---
const INITIAL_PRESCRIPTIONS = [
  {
    id: 'RX-8801',
    patient: 'Rajesh Kumar',
    uhid: 'UHID-2026-8842',
    doctor: 'Dr. Sarah Jenkins',
    time: '10:45 AM',
    status: 'Pending',
    priority: 'Urgent',
    medicines: [
      { name: 'Atorvastatin', dosage: '40mg', qty: '30 Tabs', instruction: 'Post Dinner' },
      { name: 'Aspirin', dosage: '75mg', qty: '30 Tabs', instruction: 'Post Breakfast' },
      { name: 'Clopidogrel', dosage: '75mg', qty: '15 Tabs', instruction: 'Once Daily' }
    ]
  },
  {
    id: 'RX-8802',
    patient: 'Smriti Irani',
    uhid: 'UHID-2026-1120',
    doctor: 'Dr. Rahul Verma',
    time: '11:15 AM',
    status: 'Pending',
    priority: 'Routine',
    medicines: [
      { name: 'Levetiracetam', dosage: '500mg', qty: '60 Tabs', instruction: 'BD - Twice a day' }
    ]
  },
  {
    id: 'RX-8795',
    patient: 'Amit Patel',
    uhid: 'UHID-2026-5540',
    doctor: 'Dr. Priya Singh',
    time: '09:30 AM',
    status: 'Completed',
    priority: 'Routine',
    medicines: [
      { name: 'Amoxicillin', dosage: '500mg', qty: '15 Caps', instruction: 'TDS - Thrice a day' },
      { name: 'Paracetamol', dosage: '650mg', qty: '10 Tabs', instruction: 'SOS - If fever' }
    ]
  }
];

// --- Sub-Components ---

const MedicineCheckItem = ({ med, isChecked, onToggle }) => (
  <button 
    onClick={onToggle}
    className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center justify-between group ${
      isChecked ? 'bg-emerald-50 border-emerald-200' : 'bg-white border-slate-200 hover:border-indigo-300'
    }`}
  >
    <div className="flex items-center gap-4">
      <div className={`p-2.5 rounded-xl transition-colors ${isChecked ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-400 group-hover:bg-indigo-100 group-hover:text-indigo-600'}`}>
        <Pill size={20} />
      </div>
      <div>
        <h4 className={`font-bold text-sm ${isChecked ? 'text-emerald-900 line-through opacity-70' : 'text-slate-800'}`}>
          {med.name} <span className="font-medium text-slate-500 ml-1">({med.dosage})</span>
        </h4>
        <p className="text-xs text-slate-500 font-medium mt-0.5">{med.instruction} • <span className="text-indigo-600 font-bold">{med.qty}</span></p>
      </div>
    </div>
    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${isChecked ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-200'}`}>
      {isChecked && <CheckCircle2 size={14} />}
    </div>
  </button>
);

// --- Main Page Component ---

const PrescriptionManagement = () => {
  const [activeRxId, setActiveRxId] = useState(INITIAL_PRESCRIPTIONS[0].id);
  const [completedMeds, setCompletedMeds] = useState({}); // Local check-off state
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState('Pending');

  const activeRx = useMemo(() => INITIAL_PRESCRIPTIONS.find(rx => rx.id === activeRxId), [activeRxId]);

  const filteredRxList = useMemo(() => {
    return INITIAL_PRESCRIPTIONS.filter(rx => {
      const matchesSearch = rx.patient.toLowerCase().includes(searchQuery.toLowerCase()) || rx.id.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesFilter = filter === 'All' || rx.status === filter;
      return matchesSearch && matchesFilter;
    });
  }, [searchQuery, filter]);

  const toggleMed = (medName) => {
    setCompletedMeds(prev => ({
      ...prev,
      [activeRxId]: {
        ...(prev[activeRxId] || {}),
        [medName]: !prev[activeRxId]?.[medName]
      }
    }));
  };

  const allMedsChecked = activeRx?.medicines.every(m => completedMeds[activeRxId]?.[m.name]);

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Prescription Fulfillment</h1>
          <p className="text-slate-500 text-sm mt-1">Dispense medications and verify orders from clinical staff.</p>
        </div>
        <div className="flex gap-3 w-full md:w-auto">
          <button className="flex-1 md:flex-none px-5 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl text-sm font-bold hover:bg-slate-50 transition-colors shadow-sm flex items-center justify-center gap-2">
            <Printer size={18} /> Label Printer
          </button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        
        {/* LEFT PANEL: Live Queue */}
        <div className="w-full lg:w-96 flex-shrink-0 flex flex-col gap-4">
          
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input 
                type="text" placeholder="Search Rx ID or Patient..." 
                value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:border-indigo-500 text-sm"
              />
            </div>
            <div className="flex gap-1 bg-slate-100 p-1 rounded-xl">
              {['Pending', 'Completed', 'All'].map(t => (
                <button 
                  key={t} onClick={() => setFilter(t)}
                  className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all ${filter === t ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500'}`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm flex-1 flex flex-col min-h-[500px]">
            <div className="px-5 py-4 border-b border-slate-100 bg-slate-50 flex justify-between items-center">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Incoming Queue</span>
              <span className="bg-indigo-100 text-indigo-700 py-0.5 px-2 rounded-full text-[10px] font-bold">{filteredRxList.length} Orders</span>
            </div>
            
            <div className="flex-1 overflow-y-auto custom-scrollbar p-2 space-y-1">
              {filteredRxList.map(rx => {
                const isActive = activeRxId === rx.id;
                return (
                  <button
                    key={rx.id}
                    onClick={() => setActiveRxId(rx.id)}
                    className={`w-full text-left p-4 rounded-2xl transition-all flex items-start gap-4 ${
                      isActive ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' : 'hover:bg-slate-50'
                    }`}
                  >
                    <div className={`w-10 h-10 rounded-xl flex flex-col items-center justify-center shrink-0 ${isActive ? 'bg-white/20' : 'bg-slate-100 text-slate-500'}`}>
                      <FileText size={18} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start mb-0.5">
                        <h3 className="font-bold text-sm truncate">{rx.patient}</h3>
                        {rx.priority === 'Urgent' && (
                          <span className={`text-[8px] font-black uppercase px-1 rounded ${isActive ? 'bg-white text-indigo-600' : 'bg-rose-100 text-rose-600 animate-pulse'}`}>STAT</span>
                        )}
                      </div>
                      <p className={`text-xs ${isActive ? 'text-indigo-100' : 'text-slate-500'}`}>{rx.id} • {rx.time}</p>
                      <div className="mt-2 flex items-center gap-2">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${isActive ? 'border-white/30 bg-white/10' : 'bg-slate-50 border-slate-200 text-slate-500'}`}>
                          {rx.medicines.length} Items
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* RIGHT PANEL: Dispense Workspace */}
        <div className="flex-1 bg-white rounded-3xl border border-slate-200 shadow-sm flex flex-col min-h-[600px] overflow-hidden">
          <AnimatePresence mode="wait">
            {activeRx ? (
              <motion.div
                key={activeRxId}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex flex-col h-full"
              >
                {/* Workspace Header */}
                <div className="p-6 sm:p-8 border-b border-slate-100 bg-slate-50/50">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6">
                    <div className="flex items-start gap-5">
                      <div className="w-16 h-16 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center shadow-sm shrink-0">
                         <ClipboardList size={32} />
                      </div>
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <h2 className="text-2xl font-black text-slate-900">{activeRx.patient}</h2>
                          <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase border ${activeRx.status === 'Completed' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-amber-50 text-amber-700 border-amber-200'}`}>
                            {activeRx.status}
                          </span>
                        </div>
                        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-600 font-medium">
                          <span className="flex items-center gap-1.5"><User size={14} className="text-slate-400"/> {activeRx.uhid}</span>
                          <span className="flex items-center gap-1.5"><Stethoscope size={14} className="text-slate-400"/> {activeRx.doctor}</span>
                          <span className="flex items-center gap-1.5"><Clock size={14} className="text-slate-400"/> Requested {activeRx.time}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Medicine Verification List */}
                <div className="flex-1 p-6 sm:p-8 bg-slate-50/30 overflow-y-auto">
                  <div className="max-w-2xl mx-auto">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="font-bold text-slate-800 text-lg flex items-center gap-2">
                         Verify Medications <span className="text-xs font-medium text-slate-400">(Check items as you dispense)</span>
                      </h3>
                      <button className="text-xs font-bold text-indigo-600 hover:text-indigo-800">Expand All Instructions</button>
                    </div>

                    <div className="space-y-3">
                      {activeRx.medicines.map((med, idx) => (
                        <MedicineCheckItem 
                          key={idx} 
                          med={med} 
                          isChecked={!!completedMeds[activeRxId]?.[med.name] || activeRx.status === 'Completed'}
                          onToggle={() => toggleMeds(med.name)}
                          disabled={activeRx.status === 'Completed'}
                        />
                      ))}
                    </div>

                    {/* Alerts/Notes */}
                    <div className="mt-8 p-4 bg-blue-50 border border-blue-100 rounded-2xl flex items-start gap-4">
                      <Info size={20} className="text-blue-500 shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-bold text-blue-900">Pharmacist Note</p>
                        <p className="text-xs text-blue-700 mt-1 leading-relaxed">
                          Verify the batch expiry for <strong>Atorvastatin</strong> before labeling. Provide the patient with the "Chronic Care" counseling leaflet.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Footer */}
                <div className="p-6 border-t border-slate-100 bg-white flex flex-col sm:flex-row justify-between items-center gap-4">
                  <p className="text-sm font-medium text-slate-500">
                    {activeRx.status === 'Completed' ? (
                      <span className="flex items-center gap-2 text-emerald-600 font-bold"><CheckCircle2 size={18}/> Order Dispatched Successfully</span>
                    ) : (
                      <span>Items Verified: <strong>{Object.values(completedMeds[activeRxId] || {}).filter(Boolean).length}</strong> / {activeRx.medicines.length}</span>
                    )}
                  </p>
                  
                  <div className="flex gap-3 w-full sm:w-auto">
                    <button className="flex-1 sm:flex-none px-6 py-2.5 bg-white border border-slate-200 text-slate-600 rounded-xl text-sm font-bold hover:bg-slate-50 transition-colors">
                      Report Error
                    </button>
                    <button 
                      disabled={!allMedsChecked || activeRx.status === 'Completed'}
                      className={`flex-1 sm:flex-none px-8 py-2.5 rounded-xl text-sm font-black transition-all flex items-center justify-center gap-2 shadow-lg ${
                        allMedsChecked && activeRx.status !== 'Completed'
                        ? 'bg-emerald-600 text-white shadow-emerald-200 hover:bg-emerald-700 hover:-translate-y-0.5' 
                        : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                      }`}
                    >
                      <PackageCheck size={18} /> Mark as Dispensed
                    </button>
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center p-12 text-center text-slate-400">
                <ClipboardList size={64} className="mb-4 opacity-20" />
                <h3 className="text-lg font-bold text-slate-500">Select a Prescription</h3>
                <p className="text-sm max-w-xs mx-auto">Choose an order from the queue to begin the fulfillment process.</p>
              </div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
};

export default PrescriptionManagement;