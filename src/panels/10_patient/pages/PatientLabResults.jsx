import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FlaskConical, Search, Download, 
  Activity, Droplet, FileText, CheckCircle2, 
  AlertCircle, Clock, ChevronRight, Share2,
  Stethoscope, Info, ShieldAlert, HeartPulse
} from 'lucide-react';

// --- Mock Data ---
const LAB_RESULTS = [
  { 
    id: 'LAB-2026-092', testName: 'Comprehensive Lipid Profile', category: 'Biochemistry',
    date: 'Mar 10, 2026', doctor: 'Dr. Sarah Jenkins', status: 'Available',
    summary: 'Your cholesterol levels show slight elevation in LDL. Dietary modifications recommended as discussed.',
    parameters: [
      { name: 'Total Cholesterol', value: 215, unit: 'mg/dL', refMin: 0, refMax: 200, status: 'High', type: 'higher-is-worse' },
      { name: 'HDL (Good Cholesterol)', value: 45, unit: 'mg/dL', refMin: 40, refMax: 60, status: 'Normal', type: 'higher-is-better' },
      { name: 'LDL (Bad Cholesterol)', value: 145, unit: 'mg/dL', refMin: 0, refMax: 100, status: 'High', type: 'higher-is-worse' },
      { name: 'Triglycerides', value: 130, unit: 'mg/dL', refMin: 0, refMax: 150, status: 'Normal', type: 'higher-is-worse' }
    ]
  },
  { 
    id: 'LAB-2026-088', testName: 'Complete Blood Count (CBC)', category: 'Hematology',
    date: 'Feb 15, 2026', doctor: 'Dr. Rahul Verma', status: 'Available',
    summary: 'All blood counts are within optimal ranges. No signs of anemia or infection.',
    parameters: [
      { name: 'Hemoglobin (Hb)', value: 14.2, unit: 'g/dL', refMin: 13.0, refMax: 17.0, status: 'Normal', type: 'range' },
      { name: 'WBC Count', value: 6.5, unit: 'thou/µL', refMin: 4.0, refMax: 11.0, status: 'Normal', type: 'range' },
      { name: 'Platelets', value: 250, unit: 'thou/µL', refMin: 150, refMax: 400, status: 'Normal', type: 'range' }
    ]
  },
  { 
    id: 'LAB-2026-105', testName: 'HbA1c (Glycated Hemoglobin)', category: 'Endocrinology',
    date: 'Mar 14, 2026', doctor: 'Dr. Priya Singh', status: 'Processing',
    summary: null,
    parameters: []
  },
  { 
    id: 'LAB-2025-442', testName: 'Thyroid Panel (T3, T4, TSH)', category: 'Endocrinology',
    date: 'Nov 10, 2025', doctor: 'Dr. Priya Singh', status: 'Available',
    summary: 'TSH is slightly elevated indicating mild hypothyroidism. Prescription has been adjusted.',
    parameters: [
      { name: 'TSH', value: 4.8, unit: 'mIU/L', refMin: 0.4, refMax: 4.0, status: 'High', type: 'range' },
      { name: 'Free T4', value: 1.1, unit: 'ng/dL', refMin: 0.8, refMax: 1.8, status: 'Normal', type: 'range' }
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
      <h3 className="text-2xl font-black text-slate-900">{value}</h3>
      <p className="text-[10px] text-slate-400 font-bold uppercase mt-1">{subtitle}</p>
    </div>
  </div>
);

// Visual Range Indicator Component for Patients
const BiomarkerRange = ({ param }) => {
  // Simple layout logic for the visual bar based on the parameter type
  const isHigh = param.status === 'High';
  const isLow = param.status === 'Low';
  const isNormal = param.status === 'Normal';

  // Calculate a visual percentage just for UI positioning (Mock logic)
  let markerPercent = 50; // default middle
  if (isHigh) markerPercent = 85;
  if (isLow) markerPercent = 15;
  if (param.type === 'higher-is-worse' && isNormal) markerPercent = 30;

  return (
    <div className="py-4 border-b border-slate-100 last:border-0 group">
      <div className="flex justify-between items-end mb-3">
        <div>
          <h4 className="font-bold text-slate-800 text-sm group-hover:text-indigo-600 transition-colors">{param.name}</h4>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">
            Standard Range: {param.refMin} - {param.refMax} {param.unit}
          </p>
        </div>
        <div className="text-right">
          <div className="flex items-center gap-2 justify-end">
            <span className={`text-xl font-black ${isNormal ? 'text-slate-900' : isHigh ? 'text-rose-600' : 'text-amber-600'}`}>
              {param.value}
            </span>
            <span className="text-xs font-bold text-slate-400">{param.unit}</span>
          </div>
          {/* Status Badge */}
          <span className={`inline-block mt-1 px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-wider border ${
            isNormal ? 'bg-emerald-50 text-emerald-600 border-emerald-200' : 
            isHigh ? 'bg-rose-50 text-rose-600 border-rose-200' : 'bg-amber-50 text-amber-600 border-amber-200'
          }`}>
            {param.status}
          </span>
        </div>
      </div>

      {/* The Visual Bar */}
      <div className="relative h-2 w-full bg-slate-100 rounded-full overflow-hidden flex">
        {param.type === 'higher-is-worse' ? (
          <>
             <div className="h-full bg-emerald-400 w-1/2"></div>
             <div className="h-full bg-rose-400 w-1/2"></div>
          </>
        ) : param.type === 'higher-is-better' ? (
          <>
             <div className="h-full bg-rose-400 w-1/3"></div>
             <div className="h-full bg-emerald-400 w-2/3"></div>
          </>
        ) : (
          <>
             <div className="h-full bg-amber-400 w-1/4"></div>
             <div className="h-full bg-emerald-400 w-2/4"></div>
             <div className="h-full bg-rose-400 w-1/4"></div>
          </>
        )}
      </div>
      
      {/* Marker Point */}
      <div className="relative w-full h-4 -mt-3">
        <div 
          className={`absolute top-0 w-4 h-4 rounded-full border-2 border-white shadow-md transform -translate-x-1/2 ${isNormal ? 'bg-slate-800' : isHigh ? 'bg-rose-600' : 'bg-amber-500'}`}
          style={{ left: `${markerPercent}%` }}
        />
      </div>
    </div>
  );
};

// --- Main Page Component ---

const PatientLabResults = () => {
  const [filter, setFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTestId, setActiveTestId] = useState(LAB_RESULTS[0].id);

  const activeTest = useMemo(() => LAB_RESULTS.find(t => t.id === activeTestId), [activeTestId]);

  const filteredResults = useMemo(() => {
    return LAB_RESULTS.filter(t => {
      const matchesSearch = t.testName.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesFilter = filter === 'All' || t.status === filter;
      return matchesSearch && matchesFilter;
    });
  }, [searchQuery, filter]);

  // Derived KPI Logic
  const abnormalCount = LAB_RESULTS.flatMap(r => r.parameters).filter(p => p && p.status !== 'Normal').length;

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 max-w-[1400px] mx-auto">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Lab Results</h1>
          <p className="text-slate-500 text-sm font-medium mt-1">Track your biomarkers, view pathology reports, and monitor your health trends.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-5 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl text-sm font-bold shadow-sm hover:bg-slate-50 transition-all flex items-center gap-2">
            <Activity size={18} /> View Health Trends
          </button>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto">
        
        {/* KPI STATS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard title="Tests This Year" value="04" subtitle="Total completed" icon={FlaskConical} color="bg-blue-500" />
          <StatCard title="Optimal Markers" value="06" subtitle="Within normal range" icon={CheckCircle2} color="bg-emerald-500" />
          <StatCard title="Attention Needed" value={`0${abnormalCount}`} subtitle="Out of range" icon={ShieldAlert} color={abnormalCount > 0 ? "bg-rose-500" : "bg-slate-400"} />
          <StatCard title="Pending Results" value="01" subtitle="Currently processing" icon={Clock} color="bg-amber-500" />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
          
          {/* LEFT COLUMN: Test Ledger (5 cols) */}
          <div className="xl:col-span-5 space-y-6">
            
            {/* Filters & Search */}
            <div className="bg-white p-4 rounded-[2rem] border border-slate-200 shadow-sm space-y-4">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" placeholder="Search test name (e.g. Lipid Profile)..." 
                  value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none text-sm transition-all font-medium"
                />
              </div>
              <div className="flex gap-2 overflow-x-auto pb-1 custom-scrollbar">
                {['All', 'Available', 'Processing'].map(t => (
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
                <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Recent Test Orders</span>
                <span className="bg-indigo-100 text-indigo-700 py-0.5 px-2 rounded-full text-[10px] font-bold">{filteredResults.length} Found</span>
              </div>
              
              <div className="flex-1 overflow-y-auto custom-scrollbar p-3 space-y-2">
                <AnimatePresence>
                  {filteredResults.map(test => {
                    const isActive = activeTestId === test.id;
                    const isProcessing = test.status === 'Processing';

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
                          <div className={`p-3 rounded-xl shrink-0 transition-colors ${
                            isActive ? 'bg-indigo-600 text-white shadow-md' : 
                            isProcessing ? 'bg-amber-50 text-amber-500' : 'bg-emerald-50 text-emerald-500'
                          }`}>
                            {isProcessing ? <Clock size={20}/> : <Droplet size={20}/>}
                          </div>
                          <div>
                            <h3 className={`font-black text-sm mb-0.5 ${isActive ? 'text-indigo-900' : 'text-slate-900'}`}>{test.testName}</h3>
                            <p className={`text-[10px] font-bold uppercase tracking-widest ${isActive ? 'text-indigo-600' : 'text-slate-500'} mb-1`}>{test.category}</p>
                            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">{test.date}</p>
                          </div>
                        </div>
                        <div className="text-right shrink-0 pl-2">
                          <span className={`inline-block mb-2 px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-wider border ${
                            isProcessing ? 'bg-amber-50 text-amber-600 border-amber-200' : 'bg-emerald-50 text-emerald-600 border-emerald-200'
                          }`}>
                            {test.status}
                          </span>
                        </div>
                      </motion.button>
                    );
                  })}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Interactive Report Viewer (7 cols) */}
          <div className="xl:col-span-7">
            <AnimatePresence mode="wait">
              {activeTest ? (
                <motion.div
                  key={activeTest.id}
                  initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                  className="bg-white rounded-[2.5rem] border border-slate-200 shadow-xl overflow-hidden flex flex-col sticky top-8 min-h-[700px]"
                >
                  
                  {/* Report Header */}
                  <div className={`p-8 text-white relative overflow-hidden shrink-0 ${activeTest.status === 'Processing' ? 'bg-amber-600' : 'bg-slate-900'}`}>
                    <div className="relative z-10 flex justify-between items-start">
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <span className={`px-3 py-1 border rounded-lg text-[10px] font-black uppercase tracking-widest ${
                            activeTest.status === 'Processing' ? 'bg-white/20 border-white/30 text-white' : 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30'
                          }`}>
                            LABORATORY REPORT
                          </span>
                          <span className={`text-sm font-mono ${activeTest.status === 'Processing' ? 'text-white/70' : 'text-slate-400'}`}>{activeTest.id}</span>
                        </div>
                        <h2 className="text-3xl font-black mb-1 leading-tight pr-8">{activeTest.testName}</h2>
                        <p className={`text-sm font-medium flex items-center gap-2 mt-2 ${activeTest.status === 'Processing' ? 'text-white/80' : 'text-slate-400'}`}>
                           <Stethoscope size={14}/> Ordered by {activeTest.doctor}
                        </p>
                      </div>
                    </div>
                    {/* Background Graphic */}
                    {activeTest.status === 'Processing' ? (
                      <Clock size={160} className="absolute -bottom-10 -right-10 text-white/10 rotate-12" />
                    ) : (
                      <FlaskConical size={160} className="absolute -bottom-10 -right-10 text-white/5 rotate-12" />
                    )}
                  </div>

                  <div className="flex-1 flex flex-col bg-slate-50/50">
                    
                    {/* STATE A: Processing */}
                    {activeTest.status === 'Processing' && (
                      <div className="flex-1 flex flex-col items-center justify-center p-12 text-center">
                        <div className="w-24 h-24 bg-amber-100 text-amber-500 rounded-full flex items-center justify-center mb-6 animate-pulse">
                          <Activity size={48} />
                        </div>
                        <h3 className="text-xl font-black text-slate-900 mb-2">Sample Processing</h3>
                        <p className="text-slate-500 text-sm max-w-sm mb-8">Your sample has been collected and is currently being analyzed in the laboratory. You will be notified once the report is generated.</p>
                      </div>
                    )}

                    {/* STATE B: Results Available */}
                    {activeTest.status === 'Available' && (
                      <div className="flex-1 flex flex-col p-8 overflow-y-auto">
                        
                        {/* Toolbar */}
                        <div className="flex justify-between items-center mb-6 pb-4 border-b border-slate-200">
                           <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest flex items-center gap-2">
                             <HeartPulse className="text-indigo-600" size={18}/> Biomarker Analysis
                           </h3>
                           <div className="flex gap-2">
                             <button className="p-2 bg-white border border-slate-200 text-slate-600 rounded-xl hover:bg-slate-100 shadow-sm transition-colors" title="Share with Doctor">
                               <Share2 size={16} />
                             </button>
                             <button className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-xl text-xs font-bold hover:bg-slate-50 shadow-sm transition-colors flex items-center gap-2">
                               <Download size={14} /> PDF Report
                             </button>
                           </div>
                        </div>

                        {/* Doctor's Summary Note */}
                        {activeTest.summary && (
                          <div className="bg-indigo-50/50 border border-indigo-100 p-5 rounded-2xl mb-8 flex items-start gap-3">
                             <Info className="text-indigo-500 shrink-0 mt-0.5" size={20}/>
                             <div>
                               <p className="text-[10px] font-black text-indigo-800 uppercase tracking-widest mb-1">Doctor's Interpretation</p>
                               <p className="text-sm font-medium text-indigo-900 leading-relaxed">{activeTest.summary}</p>
                             </div>
                          </div>
                        )}

                        {/* Visual Parameters List */}
                        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
                          {activeTest.parameters.map((param, idx) => (
                            <BiomarkerRange key={idx} param={param} />
                          ))}
                        </div>

                      </div>
                    )}
                  </div>

                </motion.div>
              ) : (
                <div className="flex h-[700px] flex-col items-center justify-center bg-slate-100/50 rounded-[2.5rem] border-2 border-dashed border-slate-200 text-center p-12">
                   <FlaskConical size={64} className="text-slate-200 mb-4" />
                   <h3 className="text-slate-400 font-bold uppercase tracking-widest">No Test Selected</h3>
                   <p className="text-slate-300 text-sm mt-2">Select a lab test from the left panel to view your biomarker analysis.</p>
                </div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </div>
  );
};

export default PatientLabResults;