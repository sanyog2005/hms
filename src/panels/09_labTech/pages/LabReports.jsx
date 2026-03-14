import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FileText, Search, Printer, Mail, 
  Download, History, User, CheckCircle2, 
  Clock, Activity, Calendar, FileDigit, 
  ChevronRight, FileSignature, ShieldCheck,
  Eye, Send
} from 'lucide-react';

// --- Mock Data ---
const PUBLISHED_REPORTS = [
  { 
    id: 'REP-2026-901', patient: 'Vikram Malhotra', uhid: 'UHID-3391', age: '45y', gender: 'M',
    testName: 'Complete Blood Count (CBC)', category: 'Hematology', date: 'Mar 14, 2026', time: '02:15 PM',
    status: 'Ready to Print', doctor: 'Dr. Rahul Verma',
    history: [
      { id: 'REP-2026-901', test: 'Complete Blood Count (CBC)', date: 'Mar 14, 2026', result: 'Normal' },
      { id: 'REP-2025-442', test: 'Lipid Profile', date: 'Nov 10, 2025', result: 'Abnormal' },
      { id: 'REP-2025-110', test: 'HbA1c', date: 'Jun 05, 2025', result: 'Normal' }
    ]
  },
  { 
    id: 'REP-2026-902', patient: 'Ananya Joshi', uhid: 'UHID-7721', age: '28y', gender: 'F',
    testName: 'Thyroid Panel (T3, T4, TSH)', category: 'Endocrinology', date: 'Mar 14, 2026', time: '01:30 PM',
    status: 'Emailed', doctor: 'Dr. Priya Singh',
    history: [
      { id: 'REP-2026-902', test: 'Thyroid Panel (T3, T4, TSH)', date: 'Mar 14, 2026', result: 'Normal' },
      { id: 'REP-2024-881', test: 'Beta HCG', date: 'Aug 22, 2024', result: 'Positive' }
    ]
  },
  { 
    id: 'REP-2026-903', patient: 'David D Souza', uhid: 'UHID-2204', age: '62y', gender: 'M',
    testName: 'Histopathology (Biopsy)', category: 'Pathology', date: 'Mar 13, 2026', time: '04:45 PM',
    status: 'Printed', doctor: 'Dr. Sarah Jenkins',
    history: [
      { id: 'REP-2026-903', test: 'Histopathology (Biopsy)', date: 'Mar 13, 2026', result: 'Requires Attention' },
      { id: 'REP-2026-890', test: 'Endoscopy Fluid Analysis', date: 'Mar 10, 2026', result: 'Abnormal' },
      { id: 'REP-2023-102', test: 'Liver Function Test', date: 'Jan 15, 2023', result: 'Normal' }
    ]
  },
  { 
    id: 'REP-2026-904', patient: 'Smriti Irani', uhid: 'UHID-1120', age: '54y', gender: 'F',
    testName: 'Lipid Profile', category: 'Biochemistry', date: 'Mar 14, 2026', time: '11:00 AM',
    status: 'Ready to Print', doctor: 'Dr. Vikram Das',
    history: [
      { id: 'REP-2026-904', test: 'Lipid Profile', date: 'Mar 14, 2026', result: 'Normal' }
    ]
  },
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

const LabReports = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState('All');
  const [activeReportId, setActiveReportId] = useState(PUBLISHED_REPORTS[0].id);
  const [activeTab, setActiveTab] = useState('Current Report'); // 'Current Report' | 'Patient History'
  const [isPrinting, setIsPrinting] = useState(false);

  const activeReport = useMemo(() => PUBLISHED_REPORTS.find(r => r.id === activeReportId), [activeReportId]);

  const filteredReports = useMemo(() => {
    return PUBLISHED_REPORTS.filter(r => {
      const matchesSearch = r.patient.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            r.uhid.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            r.id.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesFilter = filter === 'All' || r.status === filter;
      return matchesSearch && matchesFilter;
    });
  }, [searchQuery, filter]);

  const handlePrint = () => {
    setIsPrinting(true);
    setTimeout(() => {
      setIsPrinting(false);
      alert(`Report ${activeReport.id} sent to Printer (Tray 1).`);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 max-w-[1400px] mx-auto">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Lab Reports Archive</h1>
          <p className="text-slate-500 text-sm font-medium mt-1">Access verified results, print official documents, and view patient history.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-5 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl text-sm font-bold shadow-sm hover:bg-slate-50 transition-all flex items-center gap-2">
            <Mail size={18} /> Bulk Email Dispatch
          </button>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto">
        
        {/* KPI STATS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard title="Ready for Dispatch" value="42" subtitle="Awaiting Print/Email" icon={FileDigit} color="bg-amber-500" />
          <StatCard title="Printed Today" value="128" subtitle="Physical Copies" icon={Printer} color="bg-indigo-500" />
          <StatCard title="Emailed Today" value="315" subtitle="Digital Delivery" icon={Send} color="bg-emerald-500" />
          <StatCard title="Total Archive" value="84.2K" subtitle="Digitized Reports" icon={History} color="bg-blue-500" />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
          
          {/* LEFT COLUMN: Report List (4 cols) */}
          <div className="xl:col-span-4 space-y-6">
            
            {/* Filters & Search */}
            <div className="bg-white p-4 rounded-[2rem] border border-slate-200 shadow-sm space-y-4">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" placeholder="Search Patient, UHID, or ID..." 
                  value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none text-sm transition-all font-medium"
                />
              </div>
              <div className="flex gap-2 overflow-x-auto pb-1 custom-scrollbar">
                {['All', 'Ready to Print', 'Printed', 'Emailed'].map(t => (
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
                <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Recent Reports</span>
                <span className="bg-slate-200 text-slate-600 py-0.5 px-2 rounded-full text-[10px] font-bold">{filteredReports.length} Results</span>
              </div>
              
              <div className="flex-1 overflow-y-auto custom-scrollbar p-3 space-y-2">
                <AnimatePresence>
                  {filteredReports.map(report => {
                    const isActive = activeReportId === report.id;
                    return (
                      <motion.button
                        key={report.id}
                        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }}
                        onClick={() => { setActiveReportId(report.id); setActiveTab('Current Report'); }}
                        className={`w-full text-left p-4 rounded-2xl transition-all flex items-start justify-between border-2 group ${
                          isActive ? 'bg-indigo-50/50 border-indigo-600 shadow-sm ring-2 ring-indigo-50' : 'bg-white border-slate-100 hover:border-indigo-200 hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-start gap-4">
                          <div className={`p-3 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                            isActive ? 'bg-indigo-600 text-white shadow-md' : 'bg-slate-100 text-slate-500'
                          }`}>
                            <FileText size={20}/>
                          </div>
                          <div>
                            <h3 className={`font-black text-sm mb-0.5 ${isActive ? 'text-indigo-900' : 'text-slate-900'}`}>{report.patient}</h3>
                            <p className={`text-xs font-bold ${isActive ? 'text-indigo-600' : 'text-slate-600'} mb-1 truncate max-w-[150px]`}>{report.testName}</p>
                            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">{report.id}</p>
                          </div>
                        </div>
                        <div className="text-right shrink-0 pl-2">
                          <span className={`inline-block mb-2 px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-wider border ${
                            report.status === 'Ready to Print' ? 'bg-amber-50 text-amber-600 border-amber-200' : 
                            report.status === 'Emailed' ? 'bg-blue-50 text-blue-600 border-blue-200' : 'bg-emerald-50 text-emerald-600 border-emerald-200'
                          }`}>
                            {report.status}
                          </span>
                          <p className={`text-[10px] font-bold ${isActive ? 'text-indigo-400' : 'text-slate-400'}`}>{report.date}</p>
                        </div>
                      </motion.button>
                    );
                  })}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Document Viewer & History (8 cols) */}
          <div className="xl:col-span-8">
            <AnimatePresence mode="wait">
              {activeReport ? (
                <motion.div
                  key={activeReport.id}
                  initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                  className="bg-white rounded-[2.5rem] border border-slate-200 shadow-xl overflow-hidden flex flex-col sticky top-8 min-h-[800px]"
                >
                  {/* Action Header */}
                  <div className="p-6 border-b border-slate-100 bg-slate-900 text-white flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center border border-white/20">
                        <User size={24} className="text-indigo-300" />
                      </div>
                      <div>
                        <h2 className="text-xl font-black">{activeReport.patient}</h2>
                        <p className="text-xs text-slate-400 font-medium">{activeReport.uhid} • {activeReport.age}/{activeReport.gender}</p>
                      </div>
                    </div>
                    
                    <div className="flex gap-2 w-full sm:w-auto">
                      <button className="flex-1 sm:flex-none py-2.5 px-4 bg-white/10 hover:bg-white/20 border border-white/10 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2">
                        <Download size={16}/> PDF
                      </button>
                      <button className="flex-1 sm:flex-none py-2.5 px-4 bg-white/10 hover:bg-white/20 border border-white/10 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2">
                        <Mail size={16}/> Email
                      </button>
                      <button 
                        onClick={handlePrint} disabled={isPrinting}
                        className="flex-1 sm:flex-none py-2.5 px-6 bg-indigo-500 hover:bg-indigo-400 text-white rounded-xl text-sm font-black transition-all flex items-center justify-center gap-2 shadow-lg disabled:opacity-50"
                      >
                        {isPrinting ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"/> : <><Printer size={16}/> Print</>}
                      </button>
                    </div>
                  </div>

                  {/* Tab Navigation */}
                  <div className="flex px-6 border-b border-slate-100 bg-slate-50/50">
                    {['Current Report', 'Patient History'].map(tab => (
                      <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`px-6 py-4 text-sm font-black uppercase tracking-widest border-b-2 transition-all ${
                          activeTab === tab ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-400 hover:text-slate-600'
                        }`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>

                  {/* Tab Content */}
                  <div className="flex-1 bg-slate-100 p-6 overflow-y-auto relative">
                    
                    {activeTab === 'Current Report' ? (
                      /* Simulated PDF Viewer */
                      <motion.div 
                        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                        className="max-w-2xl mx-auto bg-white shadow-lg border border-slate-200 min-h-[600px] p-8 sm:p-12 relative"
                      >
                        {/* Letterhead */}
                        <div className="border-b-2 border-indigo-600 pb-6 mb-6 flex justify-between items-end">
                          <div>
                            <h1 className="text-2xl font-black text-indigo-900 tracking-tight">MediCore Diagnostics</h1>
                            <p className="text-xs text-slate-500 mt-1">Central Reference Laboratory</p>
                          </div>
                          <div className="text-right">
                            <p className="text-xs font-bold text-slate-800">Report ID: {activeReport.id}</p>
                            <p className="text-xs text-slate-500 mt-0.5">Date: {activeReport.date} {activeReport.time}</p>
                          </div>
                        </div>

                        {/* Patient Meta */}
                        <div className="grid grid-cols-2 gap-4 mb-8 text-sm bg-slate-50 p-4 rounded-lg border border-slate-100">
                          <div>
                            <p><span className="text-slate-500">Patient:</span> <span className="font-bold text-slate-900">{activeReport.patient}</span></p>
                            <p><span className="text-slate-500">UHID:</span> <span className="font-bold text-slate-900">{activeReport.uhid}</span></p>
                          </div>
                          <div>
                            <p><span className="text-slate-500">Ref Doctor:</span> <span className="font-bold text-slate-900">{activeReport.doctor}</span></p>
                            <p><span className="text-slate-500">Sample:</span> <span className="font-bold text-slate-900">Peripheral Blood</span></p>
                          </div>
                        </div>

                        {/* Report Body */}
                        <div className="mb-12">
                          <h3 className="text-lg font-black text-slate-800 border-b border-slate-200 pb-2 mb-4 uppercase tracking-widest">{activeReport.testName}</h3>
                          
                          <table className="w-full text-left text-sm">
                            <thead className="bg-slate-50 text-[10px] font-black uppercase text-slate-500 tracking-widest border-b border-slate-200">
                              <tr>
                                <th className="py-3 px-2">Investigation</th>
                                <th className="py-3 px-2">Result</th>
                                <th className="py-3 px-2">Ref. Value</th>
                                <th className="py-3 px-2 text-right">Unit</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                              {/* Simulated rows based on test type */}
                              <tr>
                                <td className="py-3 px-2 font-bold text-slate-800">Primary Marker</td>
                                <td className="py-3 px-2 font-black text-slate-900">Within Limits</td>
                                <td className="py-3 px-2 text-slate-500">N/A</td>
                                <td className="py-3 px-2 text-right text-slate-500">-</td>
                              </tr>
                              <tr>
                                <td className="py-3 px-2 font-bold text-slate-800">Secondary Analysis</td>
                                <td className="py-3 px-2 font-black text-rose-600 bg-rose-50 rounded">Elevated</td>
                                <td className="py-3 px-2 text-slate-500">Normal</td>
                                <td className="py-3 px-2 text-right text-slate-500">-</td>
                              </tr>
                            </tbody>
                          </table>
                        </div>

                        {/* Signatures */}
                        <div className="absolute bottom-12 right-12 text-center">
                          <FileSignature size={48} className="mx-auto text-slate-300 mb-2" />
                          <p className="text-sm font-bold text-slate-800">Dr. A. Sharma</p>
                          <p className="text-[10px] text-slate-500 uppercase tracking-widest">Chief Pathologist</p>
                        </div>
                        
                        {/* Verified Stamp */}
                        <div className="absolute bottom-12 left-12 flex items-center gap-2 text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-100">
                          <ShieldCheck size={16} />
                          <span className="text-[10px] font-black uppercase tracking-widest">Digitally Verified</span>
                        </div>
                      </motion.div>
                    ) : (

                      /* Patient History Timeline */
                      <motion.div 
                        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                        className="max-w-3xl mx-auto space-y-4"
                      >
                        <div className="flex items-center justify-between mb-6 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
                           <h3 className="font-black text-slate-800 uppercase tracking-widest flex items-center gap-2">
                             <History size={18} className="text-indigo-600"/> Longitudinal Records
                           </h3>
                           <span className="text-xs font-bold text-slate-500 bg-slate-100 px-3 py-1 rounded-lg">{activeReport.history.length} Tests Found</span>
                        </div>

                        {activeReport.history.map((hist, idx) => (
                          <div key={idx} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:border-indigo-200 transition-all group">
                            <div className="flex items-start gap-4">
                              <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center border border-slate-100 text-slate-400 shrink-0">
                                <Calendar size={16} />
                              </div>
                              <div>
                                <h4 className="font-bold text-slate-900 text-sm">{hist.test}</h4>
                                <div className="flex items-center gap-3 mt-1">
                                  <p className="text-xs font-medium text-slate-500">{hist.date}</p>
                                  <span className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded ${
                                    hist.result === 'Normal' ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'
                                  }`}>
                                    {hist.result}
                                  </span>
                                </div>
                              </div>
                            </div>
                            <div className="w-full sm:w-auto flex gap-2">
                              <button className="flex-1 sm:flex-none px-4 py-2 border border-slate-200 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-50 transition-colors flex items-center justify-center gap-2">
                                <Eye size={14}/> View
                              </button>
                              <button className="flex-1 sm:flex-none p-2 bg-indigo-50 text-indigo-600 rounded-xl hover:bg-indigo-100 transition-colors" title="Quick Print">
                                <Printer size={16}/>
                              </button>
                            </div>
                          </div>
                        ))}
                      </motion.div>
                    )}

                  </div>
                </motion.div>
              ) : (
                <div className="flex h-[700px] flex-col items-center justify-center bg-slate-100/50 rounded-[2.5rem] border-2 border-dashed border-slate-200 text-center p-12">
                   <Printer size={64} className="text-slate-200 mb-4" />
                   <h3 className="text-slate-400 font-bold uppercase tracking-widest">No Report Selected</h3>
                   <p className="text-slate-300 text-sm mt-2">Select a verified report from the archive to view, print, or email.</p>
                </div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </div>
  );
};

export default LabReports;