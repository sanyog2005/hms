import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FileText, Search, Filter, Pill, 
  Activity, Image as ImageIcon, Download, 
  Share2, Printer, Calendar, User, 
  Stethoscope, CheckCircle2, ChevronRight,
  ShieldCheck, FileDigit
} from 'lucide-react';

// --- Mock Data ---
const MEDICAL_RECORDS = [
  { 
    id: 'REC-2026-091', type: 'Prescription', title: 'Post-Op Medication',
    date: 'Mar 14, 2026', doctor: 'Dr. Rahul Verma', department: 'Neurology',
    status: 'Active',
    details: {
      diagnosis: 'Chronic Migraine Management',
      medicines: [
        { name: 'Sumatriptan 50mg', dosage: '1-0-0', duration: 'As needed (SOS)' },
        { name: 'Naproxen 500mg', dosage: '1-0-1', duration: '3 Days' },
        { name: 'Pantoprazole 40mg', dosage: '1-0-0', duration: '5 Days' }
      ]
    }
  },
  { 
    id: 'REC-2026-088', type: 'Lab Report', title: 'Comprehensive Metabolic Panel',
    date: 'Feb 10, 2026', doctor: 'Dr. Sarah Jenkins', department: 'Pathology',
    status: 'Verified',
    details: {
      sample: 'Peripheral Blood (Fasting)',
      parameters: [
        { name: 'Fasting Blood Sugar', result: '92', unit: 'mg/dL', ref: '70 - 100', status: 'Normal' },
        { name: 'Total Cholesterol', result: '185', unit: 'mg/dL', ref: '< 200', status: 'Normal' },
        { name: 'LDL Cholesterol', result: '115', unit: 'mg/dL', ref: '< 100', status: 'High' }
      ],
      conclusion: 'Slightly elevated LDL. Advised dietary modifications.'
    }
  },
  { 
    id: 'REC-2025-142', type: 'Radiology', title: 'MRI Brain w/ Contrast',
    date: 'Nov 22, 2025', doctor: 'Dr. Vikram Das', department: 'Radiology',
    status: 'Final Report',
    details: {
      modality: 'Magnetic Resonance Imaging (3T)',
      findings: 'Brain parenchyma shows normal signal intensity. Ventricles and basal cisterns are normal. No acute infarct or hemorrhage seen.',
      impression: 'Unremarkable MRI Brain. No evidence of acute intracranial pathology.',
      images: [
        'https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&q=80&w=300&h=200',
        'https://images.unsplash.com/photo-1530497610245-94d3c16cda28?auto=format&fit=crop&q=80&w=300&h=200'
      ]
    }
  },
  { 
    id: 'REC-2025-055', type: 'Prescription', title: 'General Checkup',
    date: 'Aug 05, 2025', doctor: 'Dr. Priya Singh', department: 'General Medicine',
    status: 'Archived',
    details: {
      diagnosis: 'Viral Pharyngitis',
      medicines: [
        { name: 'Paracetamol 650mg', dosage: '1-1-1', duration: '3 Days' },
        { name: 'Cetirizine 10mg', dosage: '0-0-1', duration: '5 Days' }
      ]
    }
  }
];

const TYPE_CONFIG = {
  'Prescription': { icon: Pill, color: 'text-indigo-600', bg: 'bg-indigo-50', border: 'border-indigo-200' },
  'Lab Report': { icon: Activity, color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-200' },
  'Radiology': { icon: ImageIcon, color: 'text-purple-600', bg: 'bg-purple-50', border: 'border-purple-200' }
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

const MedicalRecords = () => {
  const [filter, setFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeRecordId, setActiveRecordId] = useState(MEDICAL_RECORDS[0].id);

  const activeRecord = useMemo(() => MEDICAL_RECORDS.find(r => r.id === activeRecordId), [activeRecordId]);

  const filteredRecords = useMemo(() => {
    return MEDICAL_RECORDS.filter(r => {
      const matchesSearch = r.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            r.doctor.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesFilter = filter === 'All' || r.type === filter;
      return matchesSearch && matchesFilter;
    });
  }, [searchQuery, filter]);

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 max-w-[1400px] mx-auto">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">My Medical Records</h1>
          <p className="text-slate-500 text-sm font-medium mt-1">Access your prescriptions, lab test results, and imaging reports.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-5 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl text-sm font-bold shadow-sm hover:bg-slate-50 transition-all flex items-center gap-2">
            <Download size={18} /> Download All
          </button>
          <button className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-bold shadow-md shadow-indigo-200 hover:bg-indigo-700 transition-all flex items-center gap-2">
            <Share2 size={18} /> Share Records
          </button>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto">
        
        {/* KPI STATS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard title="Total Documents" value="24" subtitle="Digital Archive" icon={FileDigit} color="bg-blue-500" />
          <StatCard title="Prescriptions" value="15" subtitle="Active & Past" icon={Pill} color="bg-indigo-500" />
          <StatCard title="Lab Reports" value="06" subtitle="Verified results" icon={Activity} color="bg-emerald-500" />
          <StatCard title="Radiology Scans" value="03" subtitle="Imaging history" icon={ImageIcon} color="bg-purple-500" />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
          
          {/* LEFT COLUMN: Record Ledger (4 cols) */}
          <div className="xl:col-span-4 space-y-6">
            
            {/* Filters & Search */}
            <div className="bg-white p-4 rounded-[2rem] border border-slate-200 shadow-sm space-y-4">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" placeholder="Search by doctor or title..." 
                  value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none text-sm transition-all font-medium"
                />
              </div>
              <div className="flex gap-2 overflow-x-auto pb-1 custom-scrollbar">
                {['All', 'Prescription', 'Lab Report', 'Radiology'].map(t => (
                  <button 
                    key={t} onClick={() => setFilter(t)}
                    className={`px-4 py-2 rounded-xl text-[11px] font-black uppercase tracking-widest transition-all shrink-0 ${
                      filter === t ? 'bg-indigo-600 text-white shadow-md' : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Document List */}
            <div className="bg-white rounded-[2rem] border border-slate-200 shadow-sm overflow-hidden flex flex-col min-h-[600px]">
              <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
                <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Document Vault</span>
              </div>
              
              <div className="flex-1 overflow-y-auto custom-scrollbar p-3 space-y-2">
                <AnimatePresence>
                  {filteredRecords.map(record => {
                    const isActive = activeRecordId === record.id;
                    const config = TYPE_CONFIG[record.type];
                    
                    return (
                      <motion.button
                        key={record.id}
                        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }}
                        onClick={() => setActiveRecordId(record.id)}
                        className={`w-full text-left p-4 rounded-2xl transition-all flex items-start justify-between border-2 group ${
                          isActive ? 'bg-indigo-50/50 border-indigo-600 shadow-sm ring-2 ring-indigo-50' : 'bg-white border-slate-100 hover:border-indigo-200 hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-start gap-4">
                          <div className={`p-3 rounded-xl shrink-0 transition-colors ${isActive ? 'bg-indigo-600 text-white' : config.bg + ' ' + config.color}`}>
                            <config.icon size={20}/>
                          </div>
                          <div>
                            <h3 className={`font-black text-sm mb-0.5 ${isActive ? 'text-indigo-900' : 'text-slate-900'}`}>{record.title}</h3>
                            <p className={`text-[10px] font-bold uppercase tracking-widest ${isActive ? 'text-indigo-600' : 'text-slate-500'} mb-1`}>{record.type}</p>
                            <p className="text-[10px] text-slate-400 font-bold tracking-tighter">{record.date}</p>
                          </div>
                        </div>
                      </motion.button>
                    );
                  })}
                </AnimatePresence>
                
                {filteredRecords.length === 0 && (
                  <div className="py-20 text-center text-slate-400">
                    <FileText size={40} className="mx-auto mb-3 opacity-20" />
                    <p className="font-bold">No records found</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Dynamic Viewer (8 cols) */}
          <div className="xl:col-span-8">
            <AnimatePresence mode="wait">
              {activeRecord ? (
                <motion.div
                  key={activeRecord.id}
                  initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                  className="bg-white rounded-[2.5rem] border border-slate-200 shadow-xl overflow-hidden flex flex-col sticky top-8 min-h-[750px]"
                >
                  
                  {/* Universal Header */}
                  <div className="p-8 bg-slate-900 text-white relative overflow-hidden shrink-0">
                    <div className="relative z-10">
                      <div className="flex justify-between items-start mb-4">
                        <span className={`px-3 py-1 border rounded-lg text-[10px] font-black uppercase tracking-widest ${TYPE_CONFIG[activeRecord.type].bg.replace('bg-', 'bg-').replace('50', '500/20')} ${TYPE_CONFIG[activeRecord.type].color.replace('text-', 'text-').replace('600', '300')} border-white/10`}>
                          {activeRecord.type}
                        </span>
                        <div className="flex items-center gap-2 text-xs font-bold bg-white/10 px-3 py-1.5 rounded-lg">
                          <Calendar size={14}/> {activeRecord.date}
                        </div>
                      </div>
                      
                      <h2 className="text-3xl font-black mb-2 leading-tight">{activeRecord.title}</h2>
                      
                      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-4 text-sm font-medium text-slate-300 border-t border-white/10 pt-4">
                         <span className="flex items-center gap-1.5"><Stethoscope size={16} className="text-slate-400"/> {activeRecord.doctor}</span>
                         <span className="flex items-center gap-1.5"><Activity size={16} className="text-slate-400"/> {activeRecord.department}</span>
                      </div>
                    </div>
                    {/* Background Icon */}
                    {activeRecord.type === 'Prescription' && <Pill size={160} className="absolute -bottom-10 -right-10 text-white/5 rotate-12" />}
                    {activeRecord.type === 'Lab Report' && <Activity size={160} className="absolute -bottom-10 -right-10 text-white/5 rotate-12" />}
                    {activeRecord.type === 'Radiology' && <ImageIcon size={160} className="absolute -bottom-10 -right-10 text-white/5 rotate-12" />}
                  </div>

                  {/* Universal Toolbar */}
                  <div className="bg-slate-50 border-b border-slate-100 p-4 flex justify-between items-center px-8">
                    <div className="flex items-center gap-2 text-xs font-bold text-emerald-600 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-lg">
                      <ShieldCheck size={16}/> {activeRecord.status}
                    </div>
                    <div className="flex gap-2">
                      <button className="p-2.5 bg-white border border-slate-200 text-slate-600 rounded-xl hover:bg-slate-100 transition-colors shadow-sm" title="Print">
                        <Printer size={18} />
                      </button>
                      <button className="px-4 py-2.5 bg-indigo-600 text-white rounded-xl text-xs font-bold hover:bg-indigo-700 transition-colors shadow-md flex items-center gap-2">
                        <Download size={16} /> Download PDF
                      </button>
                    </div>
                  </div>

                  {/* DYNAMIC BODY BASED ON RECORD TYPE */}
                  <div className="flex-1 p-8 overflow-y-auto bg-white">
                    
                    {/* TYPE 1: PRESCRIPTION VIEW */}
                    {activeRecord.type === 'Prescription' && (
                      <div className="space-y-6">
                        {activeRecord.details.diagnosis && (
                          <div className="bg-indigo-50/50 border border-indigo-100 p-5 rounded-2xl">
                            <p className="text-[10px] font-black text-indigo-800 uppercase tracking-widest mb-1">Clinical Diagnosis</p>
                            <p className="text-sm font-bold text-indigo-900">{activeRecord.details.diagnosis}</p>
                          </div>
                        )}
                        
                        <div>
                          <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest mb-4 border-b border-slate-100 pb-2">Prescribed Medicines</h3>
                          <div className="space-y-3">
                            {activeRecord.details.medicines.map((med, idx) => (
                              <div key={idx} className="flex items-center justify-between p-4 bg-slate-50 border border-slate-100 rounded-xl">
                                <div className="flex items-start gap-3">
                                  <div className="p-2 bg-white rounded-lg shadow-sm text-indigo-500 mt-0.5"><Pill size={16}/></div>
                                  <div>
                                    <p className="font-bold text-slate-900">{med.name}</p>
                                    <p className="text-[10px] font-black text-indigo-600 uppercase tracking-wider mt-1">{med.dosage}</p>
                                  </div>
                                </div>
                                <span className="text-xs font-bold text-slate-500 bg-white px-3 py-1.5 rounded-lg border border-slate-200">
                                  {med.duration}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* TYPE 2: LAB REPORT VIEW */}
                    {activeRecord.type === 'Lab Report' && (
                      <div className="space-y-6">
                        <p className="text-xs font-bold text-slate-500 bg-slate-50 inline-block px-3 py-1.5 rounded-lg border border-slate-200">
                          Sample: {activeRecord.details.sample}
                        </p>

                        <div className="border border-slate-200 rounded-2xl overflow-hidden">
                          <table className="w-full text-left text-sm">
                            <thead className="bg-slate-50 text-[10px] font-black uppercase text-slate-400 tracking-widest border-b border-slate-200">
                              <tr>
                                <th className="px-5 py-3">Test Parameter</th>
                                <th className="px-5 py-3">Result</th>
                                <th className="px-5 py-3">Ref. Range</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                              {activeRecord.details.parameters.map((param, idx) => (
                                <tr key={idx} className="hover:bg-slate-50 transition-colors">
                                  <td className="px-5 py-4 font-bold text-slate-800">{param.name}</td>
                                  <td className="px-5 py-4">
                                    <div className="flex items-center gap-2">
                                      <span className={`text-base font-black ${param.status === 'High' ? 'text-rose-600' : 'text-slate-900'}`}>{param.result}</span>
                                      <span className="text-xs text-slate-400 font-medium">{param.unit}</span>
                                      {param.status === 'High' && <span className="ml-2 text-[9px] font-black uppercase bg-rose-100 text-rose-600 px-1.5 py-0.5 rounded">High</span>}
                                    </div>
                                  </td>
                                  <td className="px-5 py-4 text-xs font-mono text-slate-500">{param.ref}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>

                        <div className="bg-emerald-50/50 border border-emerald-100 p-5 rounded-2xl">
                          <p className="text-[10px] font-black text-emerald-800 uppercase tracking-widest mb-1">Pathologist's Note</p>
                          <p className="text-sm font-medium text-emerald-900">{activeRecord.details.conclusion}</p>
                        </div>
                      </div>
                    )}

                    {/* TYPE 3: RADIOLOGY VIEW */}
                    {activeRecord.type === 'Radiology' && (
                      <div className="space-y-6">
                        
                        <div className="grid grid-cols-2 gap-4">
                          {activeRecord.details.images.map((img, idx) => (
                            <div key={idx} className="relative group rounded-2xl overflow-hidden border border-slate-200 shadow-sm aspect-video">
                              <img src={img} alt="Scan Slice" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                              <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/20 transition-colors flex items-center justify-center">
                                <button className="opacity-0 group-hover:opacity-100 bg-white/90 backdrop-blur-sm text-slate-900 px-4 py-2 rounded-lg text-xs font-bold transition-opacity shadow-lg">
                                  View Full Size
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className="space-y-4 pt-4 border-t border-slate-100">
                          <div>
                            <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">Observations / Findings</h4>
                            <p className="text-sm text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-100">
                              {activeRecord.details.findings}
                            </p>
                          </div>
                          <div>
                            <h4 className="text-[10px] font-black text-indigo-500 uppercase tracking-widest mb-1.5">Final Impression</h4>
                            <p className="text-sm font-bold text-indigo-900 bg-indigo-50 p-4 rounded-xl border border-indigo-100">
                              {activeRecord.details.impression}
                            </p>
                          </div>
                        </div>

                      </div>
                    )}

                  </div>
                </motion.div>
              ) : (
                <div className="flex h-[750px] flex-col items-center justify-center bg-slate-100/50 rounded-[2.5rem] border-2 border-dashed border-slate-200 text-center p-12">
                   <FileText size={64} className="text-slate-200 mb-4" />
                   <h3 className="text-slate-400 font-bold uppercase tracking-widest">Select a Document</h3>
                   <p className="text-slate-300 text-sm mt-2">Choose a prescription, lab report, or scan from the vault to view details.</p>
                </div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </div>
  );
};

export default MedicalRecords;