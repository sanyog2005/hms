import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FileText, Search, Filter, AlertCircle, 
  CheckCircle2, Clock, User, Stethoscope, 
  UploadCloud, Send, FileSignature, ChevronRight,
  Activity, Save, Paperclip, FileDigit, ShieldAlert
} from 'lucide-react';

// --- Mock Data ---
const RESULT_QUEUE = [
  { 
    id: 'RES-8801', patient: 'Vikram Malhotra', uhid: 'UHID-3391', 
    testName: 'Complete Blood Count (CBC)', category: 'Hematology', priority: 'STAT', 
    status: 'Pending Entry', doctor: 'Dr. Rahul Verma', time: '10:15 AM',
    type: 'structured',
    parameters: [
      { key: 'hb', name: 'Hemoglobin (Hb)', unit: 'g/dL', ref: '13.0 - 17.0', value: '' },
      { key: 'wbc', name: 'WBC Count', unit: 'thou/µL', ref: '4.0 - 11.0', value: '' },
      { key: 'plt', name: 'Platelet Count', unit: 'thou/µL', ref: '150 - 400', value: '' },
      { key: 'hct', name: 'Hematocrit (HCT)', unit: '%', ref: '40.0 - 50.0', value: '' }
    ]
  },
  { 
    id: 'RES-8802', patient: 'Ananya Joshi', uhid: 'UHID-7721', 
    testName: 'Histopathology (Biopsy)', category: 'Pathology', priority: 'Routine', 
    status: 'Pending Upload', doctor: 'Dr. Priya Singh', time: 'Yesterday',
    type: 'upload_only',
    notes: 'Endoscopic biopsy sample from stomach. External lab report expected.'
  },
  { 
    id: 'RES-8803', patient: 'David D Souza', uhid: 'UHID-2204', 
    testName: 'Lipid Profile', category: 'Biochemistry', priority: 'Routine', 
    status: 'Needs Verification', doctor: 'Dr. Sarah Jenkins', time: '11:30 AM',
    type: 'structured',
    parameters: [
      { key: 'chol', name: 'Total Cholesterol', unit: 'mg/dL', ref: '< 200', value: '245' },
      { key: 'hdl', name: 'HDL Cholesterol', unit: 'mg/dL', ref: '> 40', value: '38' },
      { key: 'ldl', name: 'LDL Cholesterol', unit: 'mg/dL', ref: '< 100', value: '165' }
    ]
  },
  { 
    id: 'RES-8804', patient: 'Smriti Irani', uhid: 'UHID-1120', 
    testName: 'Thyroid Panel', category: 'Endocrinology', priority: 'Urgent', 
    status: 'Pending Entry', doctor: 'Dr. Vikram Das', time: '09:00 AM',
    type: 'structured',
    parameters: [
      { key: 'tsh', name: 'TSH', unit: 'mIU/L', ref: '0.4 - 4.0', value: '' },
      { key: 't3', name: 'Free T3', unit: 'pg/mL', ref: '2.3 - 4.2', value: '' },
      { key: 't4', name: 'Free T4', unit: 'ng/dL', ref: '0.8 - 1.8', value: '' }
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

// --- Main Page Component ---

const TestResults = () => {
  const [filter, setFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTestId, setActiveTestId] = useState(RESULT_QUEUE[0].id);
  const [isProcessing, setIsProcessing] = useState(false);
  
  // State for form inputs (mocking real data entry)
  const [formData, setFormData] = useState({});

  const activeTest = useMemo(() => RESULT_QUEUE.find(t => t.id === activeTestId), [activeTestId]);

  const filteredQueue = useMemo(() => {
    return RESULT_QUEUE.filter(t => {
      const matchesSearch = t.patient.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            t.testName.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesFilter = filter === 'All' || t.status.includes(filter) || t.priority === filter;
      return matchesSearch && matchesFilter;
    });
  }, [searchQuery, filter]);

  const handleInputChange = (key, value) => {
    setFormData(prev => ({ ...prev, [activeTestId]: { ...prev[activeTestId], [key]: value } }));
  };

  const handlePublish = (e) => {
    e.preventDefault();
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      alert(`Report for ${activeTest.patient} has been cryptographically signed and routed to ${activeTest.doctor}.`);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800">
      
      {/* HEADER */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8 gap-4 max-w-[1400px] mx-auto">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Results & Reporting</h1>
          <p className="text-slate-500 text-sm font-medium mt-1">Enter diagnostic parameters, upload external reports, and publish to doctors.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-5 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl text-sm font-bold shadow-sm hover:bg-slate-50 transition-all flex items-center gap-2">
            <Activity size={18} /> View Analyzer Sync Logs
          </button>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto">
        
        {/* KPI STATS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard title="Pending Entry" value="24" subtitle="Awaiting Manual Input" icon={FileDigit} color="bg-amber-500" />
          <StatCard title="Needs Verification" value="08" subtitle="Synced from Machine" icon={ShieldAlert} color="bg-rose-500" />
          <StatCard title="Pending Uploads" value="05" subtitle="External Lab Reports" icon={UploadCloud} color="bg-blue-500" />
          <StatCard title="Published Today" value="112" subtitle="Sent to Physicians" icon={Send} color="bg-emerald-500" />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
          
          {/* LEFT COLUMN: Verification Queue (5 cols) */}
          <div className="xl:col-span-5 space-y-6">
            
            {/* Filters & Search */}
            <div className="bg-white p-4 rounded-[2rem] border border-slate-200 shadow-sm space-y-4">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" placeholder="Search Patient, Test, or ID..." 
                  value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none text-sm transition-all font-medium"
                />
              </div>
              <div className="flex gap-2 overflow-x-auto pb-1 custom-scrollbar">
                {['All', 'Pending', 'Verification', 'STAT'].map(t => (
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
            <div className="bg-white rounded-[2rem] border border-slate-200 shadow-sm overflow-hidden flex flex-col min-h-[600px]">
              <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
                <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Reporting Worklist</span>
                <span className="bg-indigo-100 text-indigo-700 py-0.5 px-2 rounded-full text-[10px] font-bold">{filteredQueue.length} Items</span>
              </div>
              
              <div className="flex-1 overflow-y-auto custom-scrollbar p-3 space-y-2">
                <AnimatePresence>
                  {filteredQueue.map(test => {
                    const isActive = activeTestId === test.id;
                    return (
                      <motion.button
                        key={test.id}
                        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }}
                        onClick={() => setActiveTestId(test.id)}
                        className={`w-full text-left p-4 rounded-2xl transition-all flex items-start justify-between border-2 group ${
                          isActive ? 'bg-indigo-50/50 border-indigo-600 shadow-sm ring-2 ring-indigo-50' : 'bg-white border-slate-100 hover:border-indigo-200 hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-start gap-4">
                          <div className={`p-3 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                            isActive ? 'bg-indigo-600 text-white shadow-md' : 
                            test.status.includes('Verification') ? 'bg-rose-50 text-rose-600' : 'bg-amber-50 text-amber-600'
                          }`}>
                            <FileSignature size={20}/>
                          </div>
                          <div>
                            <div className="flex items-center gap-2 mb-0.5">
                              <h3 className={`font-black text-sm ${isActive ? 'text-indigo-900' : 'text-slate-900'}`}>{test.patient}</h3>
                              {test.priority === 'STAT' && <span className={`text-[8px] font-black px-1.5 py-0.5 rounded uppercase ${isActive ? 'bg-rose-500 text-white' : 'bg-rose-100 text-rose-600 animate-pulse'}`}>STAT</span>}
                            </div>
                            <p className={`text-xs font-bold ${isActive ? 'text-indigo-600' : 'text-slate-600'} mb-1 truncate max-w-[180px]`}>{test.testName}</p>
                            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">{test.id}</p>
                          </div>
                        </div>
                        <div className="text-right shrink-0 pl-2">
                          <span className={`inline-block mb-2 px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-wider border ${
                            test.status.includes('Verification') ? 'bg-rose-50 text-rose-600 border-rose-200' : 'bg-amber-50 text-amber-600 border-amber-200'
                          }`}>
                            {test.status}
                          </span>
                          <p className={`text-[10px] font-bold ${isActive ? 'text-indigo-400' : 'text-slate-400'}`}>{test.time}</p>
                        </div>
                      </motion.button>
                    );
                  })}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Result Editor Workspace (7 cols) */}
          <div className="xl:col-span-7">
            <AnimatePresence mode="wait">
              {activeTest ? (
                <motion.div
                  key={activeTest.id}
                  initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                  className="bg-white rounded-[2.5rem] border border-slate-200 shadow-xl overflow-hidden flex flex-col sticky top-8"
                >
                  {/* Context Header */}
                  <div className="p-8 bg-slate-900 text-white relative overflow-hidden">
                    <div className="relative z-10">
                      <div className="flex justify-between items-start mb-4">
                        <span className={`px-3 py-1 border rounded-lg text-[10px] font-black uppercase tracking-widest ${
                          activeTest.priority === 'STAT' ? 'bg-rose-500/20 text-rose-300 border-rose-500/30' : 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30'
                        }`}>
                          {activeTest.category}
                        </span>
                        <span className="text-sm font-mono text-slate-400">{activeTest.id}</span>
                      </div>
                      
                      <h2 className="text-3xl font-black mb-2">{activeTest.patient}</h2>
                      
                      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-4 text-sm font-medium text-slate-300 border-t border-white/10 pt-4">
                         <span className="flex items-center gap-1.5"><User size={16} className="text-slate-500"/> {activeTest.uhid}</span>
                         <span className="flex items-center gap-1.5"><Stethoscope size={16} className="text-slate-500"/> {activeTest.doctor}</span>
                      </div>
                    </div>
                    {/* Background Graphic */}
                    <FileText size={160} className="absolute -bottom-10 -right-10 text-white/5 rotate-12" />
                  </div>

                  <div className="p-8 bg-slate-50/50 flex-1 flex flex-col">
                    
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-lg font-black text-slate-800">{activeTest.testName}</h3>
                      {activeTest.type === 'structured' && (
                        <button className="text-xs font-bold text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-lg hover:bg-indigo-100 transition-colors flex items-center gap-1">
                          <Activity size={14}/> Sync Analyzer Data
                        </button>
                      )}
                    </div>

                    <form onSubmit={handlePublish} className="flex-1 flex flex-col">
                      
                      {/* Scenario A: Structured Parameter Entry */}
                      {activeTest.type === 'structured' && (
                        <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm mb-6">
                          <table className="w-full text-left text-sm">
                            <thead className="bg-slate-50 text-[10px] font-black uppercase text-slate-400 tracking-widest border-b border-slate-100">
                              <tr>
                                <th className="px-6 py-4">Test Parameter</th>
                                <th className="px-6 py-4">Observed Value</th>
                                <th className="px-6 py-4 text-right">Reference Range</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                              {activeTest.parameters?.map((param) => {
                                const currentVal = formData[activeTest.id]?.[param.key] !== undefined 
                                  ? formData[activeTest.id][param.key] 
                                  : param.value;
                                
                                // Simple mock logic to highlight values if they seem abnormal (non-empty & mock condition)
                                const isAbnormal = currentVal && (activeTest.status === 'Needs Verification' && currentVal > 150);

                                return (
                                  <tr key={param.key} className="group hover:bg-slate-50/50 transition-colors">
                                    <td className="px-6 py-5 font-bold text-slate-800">{param.name}</td>
                                    <td className="px-6 py-5">
                                      <div className="flex items-center gap-2">
                                        <input 
                                          type="text" 
                                          placeholder="Value"
                                          value={currentVal}
                                          onChange={(e) => handleInputChange(param.key, e.target.value)}
                                          className={`w-28 p-2.5 bg-slate-50 border rounded-lg outline-none focus:ring-2 focus:ring-indigo-500/20 font-black text-sm transition-all ${
                                            isAbnormal ? 'border-rose-300 text-rose-700 bg-rose-50 focus:border-rose-500' : 'border-slate-200 text-slate-900 focus:border-indigo-500'
                                          }`}
                                        />
                                        <span className="text-xs text-slate-400 font-bold">{param.unit}</span>
                                        {isAbnormal && <AlertCircle size={14} className="text-rose-500 ml-1" title="Out of Range" />}
                                      </div>
                                    </td>
                                    <td className="px-6 py-5 text-right text-xs font-mono font-medium text-slate-500">
                                      {param.ref}
                                    </td>
                                  </tr>
                                );
                              })}
                            </tbody>
                          </table>
                        </div>
                      )}

                      {/* Scenario B: Upload External Report */}
                      {activeTest.type === 'upload_only' && (
                        <div className="mb-6 space-y-4">
                          <div className="bg-amber-50 p-4 rounded-xl border border-amber-100 text-amber-800 text-sm font-medium">
                            <span className="font-bold">Note:</span> {activeTest.notes}
                          </div>
                          
                          <div className="border-2 border-dashed border-slate-300 rounded-3xl bg-white flex flex-col items-center justify-center p-12 text-center hover:border-indigo-400 hover:bg-indigo-50/30 transition-all cursor-pointer group">
                             <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-indigo-100 transition-all">
                               <UploadCloud size={28} className="text-slate-400 group-hover:text-indigo-600 transition-colors" />
                             </div>
                             <h4 className="text-lg font-bold text-slate-800 mb-2">Upload Signed PDF Report</h4>
                             <p className="text-sm text-slate-500 max-w-sm mx-auto">
                               Attach the external histopathology or specialized lab report here to route it to the doctor's EMR.
                             </p>
                          </div>
                        </div>
                      )}

                      {/* Action Area */}
                      <div className="mt-auto grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-200">
                        <button type="button" className="py-4 bg-white border border-slate-200 text-slate-700 rounded-2xl font-black text-sm shadow-sm hover:bg-slate-50 transition-all flex items-center justify-center gap-2 sm:col-span-1">
                          <Save size={18} /> Save Draft
                        </button>
                        
                        <button 
                          type="submit" 
                          disabled={isProcessing}
                          className="py-4 bg-emerald-600 text-white rounded-2xl font-black text-sm shadow-lg shadow-emerald-200 hover:bg-emerald-700 transition-all flex items-center justify-center gap-2 disabled:bg-slate-400 disabled:shadow-none sm:col-span-2"
                        >
                          {isProcessing ? (
                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          ) : (
                            <><Send size={18}/> Sign & Route to {activeTest.doctor}</>
                          )}
                        </button>
                      </div>

                    </form>
                  </div>
                </motion.div>
              ) : (
                <div className="flex h-[700px] flex-col items-center justify-center bg-slate-100/50 rounded-[2.5rem] border-2 border-dashed border-slate-200 text-center p-12">
                   <FileText size={64} className="text-slate-200 mb-4" />
                   <h3 className="text-slate-400 font-bold uppercase tracking-widest">No Test Selected</h3>
                   <p className="text-slate-300 text-sm mt-2">Select a test from the worklist to verify parameters or upload external reports.</p>
                </div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </div>
  );
};

export default TestResults;