import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Scan, Images, FileSearch, Search, 
  Plus, Download, Maximize2, Clock, 
  AlertCircle, CheckCircle2, Monitor, 
  Dna, Zap, Activity, Filter, ArrowLeft
} from 'lucide-react';

// --- Mock Data ---
const MODALITIES = [
  { id: 'xray', name: 'X-Ray', icon: Zap, color: 'bg-blue-500', parts: ['Chest', 'Limb', 'Spine', 'Abdomen'] },
  { id: 'mri', name: 'MRI', icon: Dna, color: 'bg-purple-500', parts: ['Brain', 'Spine', 'Joint', 'Cardiac'] },
  { id: 'ct', name: 'CT Scan', icon: Scan, color: 'bg-indigo-500', parts: ['Head', 'Thorax', 'Abdomen', 'Angio'] },
  { id: 'us', name: 'Ultrasound', icon: Activity, color: 'bg-emerald-500', parts: ['Abdominal', 'Pelvic', 'Doppler'] },
];

const RADIOLOGY_REPORTS = [
  {
    id: 'RAD-7701',
    patient: 'John Doe',
    modality: 'MRI',
    study: 'Brain (Contrast)',
    date: 'Mar 12, 2026',
    status: 'Finalized',
    finding: 'Normal',
    indication: 'Persistent migraines and vertigo.',
    impression: 'No acute intracranial pathology. Ventricular system is normal for age.'
  },
  {
    id: 'RAD-7705',
    patient: 'Emily Chen',
    modality: 'CT Scan',
    study: 'Thorax / Chest',
    date: 'Mar 12, 2026',
    status: 'Reporting',
    finding: 'Pending',
    indication: 'Follow-up on pulmonary nodules.',
    impression: 'Radiologist is currently reviewing images.'
  },
  {
    id: 'RAD-7690',
    patient: 'Michael Brown',
    modality: 'X-Ray',
    study: 'Chest PA View',
    date: 'Mar 11, 2026',
    status: 'Finalized',
    finding: 'Abnormal',
    indication: 'Shortness of breath, cough.',
    impression: 'Mild pulmonary congestion noted. Cardiomegaly present.'
  },
  {
    id: 'RAD-7712',
    patient: 'Sarah Connor',
    modality: 'MRI',
    study: 'Lumbar Spine',
    date: 'Mar 12, 2026',
    status: 'Scheduled',
    finding: 'Pending',
    indication: 'Lower back pain radiating to left leg.',
    impression: 'Scheduled for 04:30 PM'
  }
];

// --- Sub-Components ---

const StatCard = ({ title, value, subtitle, icon: Icon, color }) => (
  <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-start gap-4 transition-all hover:shadow-md">
    <div className={`p-3 rounded-xl ${color} bg-opacity-10 shrink-0`}>
      <Icon size={22} className={color.replace('bg-', 'text-')} />
    </div>
    <div>
      <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider mb-1">{title}</p>
      <h3 className="text-2xl font-bold text-slate-900">{value}</h3>
      <p className="text-xs text-slate-400 mt-1">{subtitle}</p>
    </div>
  </div>
);

// --- Main Page Component ---

const RadiologyDashboard = () => {
  const [activeView, setActiveView] = useState('gallery'); // 'gallery' | 'order'
  const [selectedModality, setSelectedModality] = useState(MODALITIES[0]);
  const [searchQuery, setSearchQuery] = useState('');

  const renderOrderForm = () => (
    <motion.div 
      initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
      className="flex-1 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col"
    >
      <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900">New Imaging Request</h2>
          <p className="text-sm text-slate-500 mt-1">Select modality and provide clinical indications.</p>
        </div>
        <button onClick={() => setActiveView('gallery')} className="p-2 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors text-slate-600 flex items-center gap-2 text-sm font-medium">
          <ArrowLeft size={16}/> Back
        </button>
      </div>

      <div className="p-8 flex-1 overflow-y-auto">
        <div className="max-w-2xl mx-auto space-y-8">
          
          {/* Modality Selector */}
          <div className="space-y-4">
            <label className="text-sm font-bold text-slate-800 uppercase tracking-wider">1. Select Modality</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {MODALITIES.map((m) => (
                <button
                  key={m.id}
                  onClick={() => setSelectedModality(m)}
                  className={`p-4 rounded-xl border transition-all flex flex-col items-center gap-2 ${
                    selectedModality.id === m.id 
                    ? 'border-indigo-600 bg-indigo-50 text-indigo-700 shadow-md ring-1 ring-indigo-600' 
                    : 'border-slate-100 bg-slate-50 text-slate-500 hover:border-slate-300'
                  }`}
                >
                  <m.icon size={24} />
                  <span className="text-xs font-bold">{m.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Details Form */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-slate-700">Body Part / Study *</label>
              <select className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm appearance-none">
                {selectedModality.parts.map(p => <option key={p}>{p}</option>)}
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-slate-700">Priority *</label>
              <select className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm appearance-none">
                <option>Routine</option>
                <option className="text-amber-600 font-bold">Urgent</option>
                <option className="text-rose-600 font-bold">STAT (Emergency)</option>
              </select>
            </div>
            <div className="md:col-span-2 space-y-1.5">
              <label className="text-sm font-semibold text-slate-700">Clinical Indication / Reason for Study *</label>
              <textarea rows="4" placeholder="Describe symptoms, relevant history, and what to look for..." className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all text-sm resize-none"></textarea>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-100 flex justify-end gap-3">
            <button type="button" onClick={() => setActiveView('gallery')} className="px-5 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl text-sm font-medium hover:bg-slate-50 transition-colors">
              Cancel
            </button>
            <button className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-bold hover:bg-indigo-700 transition-colors shadow-md shadow-indigo-200 flex items-center gap-2">
              <Monitor size={18} /> Send to Radiology
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );

  const renderGallery = () => (
    <motion.div 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="flex-1 flex flex-col"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-6">
        {RADIOLOGY_REPORTS.filter(r => r.patient.toLowerCase().includes(searchQuery.toLowerCase())).map((report) => (
          <div key={report.id} className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden hover:shadow-md transition-all group">
            <div className="p-5">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-xl ${MODALITIES.find(m => m.name === report.modality)?.color || 'bg-slate-500'} text-white shadow-sm`}>
                    <Images size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">{report.study}</h3>
                    <p className="text-xs text-slate-500 font-medium">{report.patient} • {report.id}</p>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase border ${
                    report.status === 'Finalized' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 
                    report.status === 'Reporting' ? 'bg-amber-50 text-amber-700 border-amber-200' : 'bg-blue-50 text-blue-700 border-blue-200'
                  }`}>
                    {report.status}
                  </span>
                  <span className="text-[10px] text-slate-400 font-bold">{report.date}</span>
                </div>
              </div>

              <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 mb-4">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">Impression / Status</p>
                <p className="text-sm font-semibold text-slate-800 line-clamp-2">{report.impression}</p>
              </div>

              <div className="flex items-center gap-2">
                <button className="flex-1 py-2 bg-indigo-50 text-indigo-700 rounded-lg text-xs font-bold hover:bg-indigo-100 transition-colors flex items-center justify-center gap-2 border border-indigo-100">
                  <Maximize2 size={14} /> View Images
                </button>
                <button className="flex-1 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg text-xs font-bold hover:bg-slate-50 transition-colors flex items-center justify-center gap-2">
                  <FileSearch size={14} /> Full Report
                </button>
                <button className="p-2 bg-white border border-slate-200 text-slate-400 hover:text-indigo-600 rounded-lg">
                  <Download size={16} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Radiology & Imaging</h1>
          <p className="text-slate-500 text-sm mt-1">Order diagnostic imaging and review radiologist interpretations.</p>
        </div>
        {activeView === 'gallery' && (
          <button 
            onClick={() => setActiveView('order')}
            className="px-5 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-bold hover:bg-indigo-700 transition-colors shadow-md shadow-indigo-200 flex items-center gap-2"
          >
            <Plus size={18} /> Order New Scan
          </button>
        )}
      </div>

      {/* KPI STATS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Scans Today" value="18" subtitle="6 X-ray, 4 MRI, 8 CT" icon={Images} color="bg-blue-500" />
        <StatCard title="Pending Reports" value="5" subtitle="Average wait: 2.4 hrs" icon={Clock} color="bg-amber-500" />
        <StatCard title="Critical Findings" value="1" subtitle="Requires immediate action" icon={AlertCircle} color="bg-rose-500" />
        <StatCard title="Finalized" value="12" subtitle="Ready for review" icon={CheckCircle2} color="bg-emerald-500" />
      </div>

      {/* SEARCH & FILTERS (Visible only in gallery) */}
      {activeView === 'gallery' && (
        <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
          <div className="relative w-full sm:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search patient or report ID..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all text-sm shadow-sm"
            />
          </div>
          <div className="flex gap-2 w-full sm:w-auto">
            <button className="flex-1 sm:flex-none px-4 py-2 bg-white border border-slate-200 text-slate-600 rounded-lg text-sm font-medium hover:bg-slate-50 flex items-center justify-center gap-2">
              <Filter size={16} /> All Modalities
            </button>
          </div>
        </div>
      )}

      {/* DYNAMIC VIEW */}
      <AnimatePresence mode="wait">
        {activeView === 'gallery' ? renderGallery() : renderOrderForm()}
      </AnimatePresence>

    </div>
  );
};

export default RadiologyDashboard;