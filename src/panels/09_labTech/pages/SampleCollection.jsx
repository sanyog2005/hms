import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Droplet, TestTube, TestTube2, Printer, 
  Barcode, Search, CheckCircle2, Clock, 
  User, Stethoscope, AlertCircle, ChevronRight,
  Filter, FileSignature, Check
} from 'lucide-react';

// --- Mock Data ---
const COLLECTION_QUEUE = [
  { 
    id: 'COL-901', patient: 'Vikram Malhotra', uhid: 'UHID-3391', age: '45y', gender: 'M',
    doctor: 'Dr. Rahul Verma', time: '10:15 AM', status: 'Waiting',
    notes: 'Patient is fasting (12 hours).',
    containers: [
      { id: 'v1', type: 'EDTA (Purple Top)', tests: ['CBC', 'HbA1c'], volume: '3 ml', color: 'bg-purple-500' },
      { id: 'v2', type: 'SST (Gold Top)', tests: ['Lipid Profile', 'Liver Function (LFT)'], volume: '5 ml', color: 'bg-amber-500' }
    ]
  },
  { 
    id: 'COL-902', patient: 'Ananya Joshi', uhid: 'UHID-7721', age: '28y', gender: 'F',
    doctor: 'Dr. Priya Singh', time: '10:30 AM', status: 'Waiting',
    notes: 'Routine pregnancy screening.',
    containers: [
      { id: 'v3', type: 'SST (Gold Top)', tests: ['Thyroid Panel (TSH, T3, T4)', 'Beta HCG'], volume: '5 ml', color: 'bg-amber-500' },
      { id: 'v4', type: 'Urine Sterile Container', tests: ['Urine Routine & Micro'], volume: '30 ml', color: 'bg-yellow-400' }
    ]
  },
  { 
    id: 'COL-903', patient: 'David D Souza', uhid: 'UHID-2204', age: '62y', gender: 'M',
    doctor: 'Dr. Sarah Jenkins', time: '10:45 AM', status: 'Waiting',
    notes: '',
    containers: [
      { id: 'v5', type: 'Sodium Fluoride (Grey)', tests: ['Fasting Blood Sugar (FBS)'], volume: '2 ml', color: 'bg-slate-400' }
    ]
  },
  { 
    id: 'COL-904', patient: 'Smriti Irani', uhid: 'UHID-1120', age: '54y', gender: 'F',
    doctor: 'Dr. Vikram Das', time: '11:15 AM', status: 'Waiting',
    notes: 'Difficult veins reported previously.',
    containers: [
      { id: 'v6', type: 'EDTA (Purple Top)', tests: ['ESR'], volume: '2 ml', color: 'bg-purple-500' },
      { id: 'v7', type: 'SST (Gold Top)', tests: ['CRP', 'Rheumatoid Factor'], volume: '5 ml', color: 'bg-amber-500' }
    ]
  }
];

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

// Simulated Barcode Graphic
const MockBarcode = ({ value }) => (
  <div className="flex flex-col items-center bg-white p-2 rounded-lg border border-slate-200">
    <div className="flex h-10 w-full mb-1 opacity-80">
      {/* Generating random vertical bars to look like a barcode */}
      {[...Array(30)].map((_, i) => (
        <div key={i} className="h-full bg-slate-800" style={{ width: `${Math.random() * 3 + 1}px`, marginRight: `${Math.random() * 2 + 1}px` }}></div>
      ))}
    </div>
    <span className="text-[10px] font-mono font-bold tracking-widest text-slate-600">{value}</span>
  </div>
);

// --- Main Page Component ---

const SampleCollection = () => {
  const [filter, setFilter] = useState('Waiting');
  const [searchQuery, setSearchQuery] = useState('');
  const [activePatientId, setActivePatientId] = useState(COLLECTION_QUEUE[0].id);
  
  // States for interactive workflow
  const [generatedBarcodes, setGeneratedBarcodes] = useState(new Set());
  const [completedCollections, setCompletedCollections] = useState(new Set());
  const [isProcessing, setIsProcessing] = useState(false);

  const activePatient = useMemo(() => COLLECTION_QUEUE.find(p => p.id === activePatientId), [activePatientId]);

  const filteredQueue = useMemo(() => {
    return COLLECTION_QUEUE.filter(p => !completedCollections.has(p.id)).filter(p => {
      const matchesSearch = p.patient.toLowerCase().includes(searchQuery.toLowerCase()) || p.uhid.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesFilter = filter === 'All' || p.status === filter;
      return matchesSearch && matchesFilter;
    });
  }, [searchQuery, filter, completedCollections]);

  const handleGenerateBarcodes = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      const newBarcodes = new Set(generatedBarcodes);
      newBarcodes.add(activePatient.id);
      setGeneratedBarcodes(newBarcodes);
    }, 800);
  };

  const handleConfirmCollection = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      const newCompleted = new Set(completedCollections);
      newCompleted.add(activePatient.id);
      setCompletedCollections(newCompleted);
      setActivePatientId(null);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 max-w-[1400px] mx-auto">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Phlebotomy & Sample Entry</h1>
          <p className="text-slate-500 text-sm font-medium mt-1">Manage patient queues, print tube barcodes, and record sample collections.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-5 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl text-sm font-bold shadow-sm hover:bg-slate-50 transition-all flex items-center gap-2">
            <Printer size={18} /> Reprint Last Barcode
          </button>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto">
        
        {/* KPI STATS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard title="Waiting Area" value={filteredQueue.length} subtitle="Patients in queue" icon={Clock} color="bg-amber-500" />
          <StatCard title="Collected Today" value={completedCollections.size + 42} subtitle="Samples Dispatched" icon={CheckCircle2} color="bg-emerald-500" />
          <StatCard title="Home Collections" value="08" subtitle="Assigned to Field Staff" icon={Droplet} color="bg-blue-500" />
          <StatCard title="Barcodes Printed" value={generatedBarcodes.size + 115} subtitle="Labels Generated" icon={Barcode} color="bg-indigo-500" />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
          
          {/* LEFT COLUMN: Collection Queue (5 cols) */}
          <div className="xl:col-span-5 space-y-6">
            
            {/* Search */}
            <div className="bg-white p-4 rounded-[2rem] border border-slate-200 shadow-sm space-y-4">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" placeholder="Search Patient Name or UHID..." 
                  value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none text-sm transition-all font-medium"
                />
              </div>
            </div>

            {/* Queue List */}
            <div className="bg-white rounded-[2rem] border border-slate-200 shadow-sm overflow-hidden flex flex-col min-h-[500px]">
              <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
                <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Active Waiting Queue</span>
                <span className="bg-amber-100 text-amber-700 py-0.5 px-2 rounded-full text-[10px] font-bold">{filteredQueue.length} Waiting</span>
              </div>
              
              <div className="flex-1 overflow-y-auto custom-scrollbar p-3 space-y-2">
                <AnimatePresence>
                  {filteredQueue.map(patient => {
                    const isActive = activePatientId === patient.id;
                    const hasBarcodes = generatedBarcodes.has(patient.id);
                    
                    return (
                      <motion.button
                        key={patient.id}
                        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }}
                        onClick={() => setActivePatientId(patient.id)}
                        className={`w-full text-left p-4 rounded-2xl transition-all flex items-start justify-between border-2 group ${
                          isActive ? 'bg-indigo-50/50 border-indigo-600 shadow-sm ring-2 ring-indigo-50' : 'bg-white border-slate-100 hover:border-indigo-200 hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-start gap-4">
                          <div className={`p-3 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                            isActive ? 'bg-indigo-600 text-white shadow-md' : 'bg-slate-100 text-slate-500'
                          }`}>
                            <User size={20}/>
                          </div>
                          <div>
                            <div className="flex items-center gap-2 mb-0.5">
                              <h3 className={`font-black text-sm ${isActive ? 'text-indigo-900' : 'text-slate-900'}`}>{patient.patient}</h3>
                              {patient.notes && <AlertCircle size={12} className="text-amber-500" title="Notes Available"/>}
                            </div>
                            <p className={`text-xs font-bold ${isActive ? 'text-indigo-600' : 'text-slate-600'} mb-1`}>{patient.uhid}</p>
                            <div className="flex items-center gap-2">
                              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">{patient.containers.length} Vials Req.</span>
                              {hasBarcodes && <span className="bg-emerald-100 text-emerald-700 text-[8px] font-black uppercase px-1.5 py-0.5 rounded flex items-center gap-1"><Check size={10}/> Barcoded</span>}
                            </div>
                          </div>
                        </div>
                        <div className="text-right shrink-0 pl-2">
                          <span className={`inline-block mb-2 px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-wider border ${
                            patient.status === 'Waiting' ? 'bg-amber-50 text-amber-600 border-amber-200' : 'bg-slate-100 text-slate-500 border-slate-200'
                          }`}>
                            {patient.status}
                          </span>
                          <p className={`text-[10px] font-bold ${isActive ? 'text-indigo-400' : 'text-slate-400'}`}>Token:<br/>{patient.time}</p>
                        </div>
                      </motion.button>
                    );
                  })}
                </AnimatePresence>

                {filteredQueue.length === 0 && (
                  <div className="py-20 text-center text-slate-400">
                    <CheckCircle2 size={40} className="mx-auto mb-3 opacity-20 text-emerald-500" />
                    <p className="font-bold text-slate-600">Queue Cleared!</p>
                    <p className="text-xs mt-1">No patients currently waiting for collection.</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Collection Workspace (7 cols) */}
          <div className="xl:col-span-7">
            <AnimatePresence mode="wait">
              {activePatient ? (
                <motion.div
                  key={activePatient.id}
                  initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                  className="bg-white rounded-[2.5rem] border border-slate-200 shadow-xl overflow-hidden flex flex-col sticky top-8"
                >
                  {/* Context Header */}
                  <div className="p-8 bg-slate-900 text-white relative overflow-hidden">
                    <div className="relative z-10">
                      <div className="flex justify-between items-start mb-4">
                        <span className="px-3 py-1 bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 rounded-lg text-[10px] font-black uppercase tracking-widest">
                          COLLECTION WORKSPACE
                        </span>
                        <span className="text-sm font-mono text-slate-400">{activePatient.id}</span>
                      </div>
                      
                      <h2 className="text-3xl font-black mb-1">{activePatient.patient}</h2>
                      
                      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-4 text-sm font-medium text-slate-300 border-t border-white/10 pt-4">
                         <span className="flex items-center gap-1.5"><User size={16} className="text-slate-500"/> {activePatient.uhid} • {activePatient.age}/{activePatient.gender}</span>
                         <span className="flex items-center gap-1.5"><Stethoscope size={16} className="text-slate-500"/> {activePatient.doctor}</span>
                      </div>
                    </div>
                    {/* Background Graphic */}
                    <TestTube2 size={160} className="absolute -bottom-10 -right-10 text-white/5 rotate-12" />
                  </div>

                  <div className="p-8 bg-slate-50/50 flex-1 flex flex-col">
                    
                    {/* Clinical Details / Fasting Notes */}
                    {activePatient.notes && (
                      <div className="flex items-start gap-3 bg-amber-50 p-4 rounded-2xl border border-amber-200 mb-6 shadow-sm">
                        <AlertCircle size={20} className="text-amber-500 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-[10px] font-black text-amber-800 uppercase tracking-widest mb-1">Pre-analytical Instructions</p>
                          <p className="text-sm text-amber-900 font-medium leading-relaxed">{activePatient.notes}</p>
                        </div>
                      </div>
                    )}

                    {/* Vials Required Breakdown */}
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest">Required Containers</h3>
                      <span className="text-xs font-bold text-slate-500">{activePatient.containers.length} Vials Total</span>
                    </div>

                    <div className="space-y-4 mb-8">
                      {activePatient.containers.map((container) => {
                        const isBarcoded = generatedBarcodes.has(activePatient.id);
                        return (
                          <div key={container.id} className="bg-white border border-slate-200 p-5 rounded-3xl shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                            <div className="flex items-start gap-4">
                              <div className={`w-3 h-12 rounded-full ${container.color} shadow-inner shrink-0 mt-1`}></div>
                              <div>
                                <h4 className="font-bold text-slate-900 text-sm">{container.type}</h4>
                                <div className="flex flex-wrap gap-2 mt-1.5">
                                  {container.tests.map((t, i) => (
                                    <span key={i} className="text-[10px] font-black uppercase text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100">{t}</span>
                                  ))}
                                </div>
                                <p className="text-xs text-slate-400 font-medium mt-2 flex items-center gap-1">
                                  <Droplet size={12}/> Collect {container.volume}
                                </p>
                              </div>
                            </div>
                            
                            {/* Barcode Area */}
                            <div className="w-full sm:w-auto mt-4 sm:mt-0 pt-4 sm:pt-0 border-t sm:border-t-0 sm:border-l border-slate-100 sm:pl-6 shrink-0 flex flex-col items-center">
                              {isBarcoded ? (
                                <MockBarcode value={`${activePatient.uhid}-${container.id.toUpperCase()}`} />
                              ) : (
                                <div className="text-center">
                                  <Barcode size={32} className="mx-auto text-slate-200 mb-2" />
                                  <p className="text-[10px] font-bold text-slate-400 uppercase">Pending Generation</p>
                                </div>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Action Area */}
                    <div className="mt-auto grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-200">
                      
                      {!generatedBarcodes.has(activePatient.id) ? (
                        <button 
                          onClick={handleGenerateBarcodes} disabled={isProcessing}
                          className="py-4 bg-indigo-600 text-white rounded-2xl font-black text-sm shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all flex items-center justify-center gap-2 disabled:bg-slate-400 disabled:shadow-none sm:col-span-2"
                        >
                          {isProcessing ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <><Printer size={18}/> Generate & Print Barcodes</>}
                        </button>
                      ) : (
                        <>
                          <button className="py-4 bg-white border border-slate-200 text-slate-700 rounded-2xl font-black text-sm shadow-sm hover:bg-slate-50 transition-all flex items-center justify-center gap-2">
                            <Printer size={18} /> Reprint Labels
                          </button>
                          <button 
                            onClick={handleConfirmCollection} disabled={isProcessing}
                            className="py-4 bg-emerald-600 text-white rounded-2xl font-black text-sm shadow-lg shadow-emerald-200 hover:bg-emerald-700 transition-all flex items-center justify-center gap-2 disabled:bg-slate-400 disabled:shadow-none"
                          >
                            {isProcessing ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <><CheckCircle2 size={18}/> Confirm Sample Collected</>}
                          </button>
                        </>
                      )}

                    </div>

                  </div>
                </motion.div>
              ) : (
                <div className="flex h-[700px] flex-col items-center justify-center bg-slate-100/50 rounded-[2.5rem] border-2 border-dashed border-slate-200 text-center p-12">
                   <TestTube size={64} className="text-slate-200 mb-4" />
                   <h3 className="text-slate-400 font-bold uppercase tracking-widest">Next Patient Ready</h3>
                   <p className="text-slate-300 text-sm mt-2">Select a patient from the waiting queue to review requested vials and print barcodes.</p>
                </div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </div>
  );
};

export default SampleCollection;