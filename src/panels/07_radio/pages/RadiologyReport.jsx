import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FileText, Send, Paperclip, Mic, 
  Save, LayoutTemplate, User, Stethoscope, 
  Activity, AlertCircle, Image as ImageIcon, 
  CheckCircle2, Plus, X, Maximize2, Hash
} from 'lucide-react';

// --- Mock Data ---
const SCAN_CONTEXT = {
  id: 'RAD-2026-101',
  patient: 'Rajesh Kumar',
  uhid: 'UHID-8842',
  age: '45y',
  gender: 'Male',
  scanType: 'MRI Brain w/ Contrast',
  modality: 'MRI',
  date: 'Mar 14, 2026',
  referringDoctor: 'Dr. Rahul Verma',
  department: 'Neurology',
  clinicalNotes: 'Sudden onset severe headache, rule out hemorrhagic stroke or aneurysm.'
};

const TEMPLATES = [
  { id: 't1', name: 'Normal Brain MRI', content: "CLINICAL INDICATION: [Insert]\n\nTECHNIQUE: Multiplanar multisequence MRI of the brain was performed with and without IV contrast.\n\nFINDINGS:\nBrain Parenchyma: Normal volume and signal intensity. No acute infarct, hemorrhage, or mass lesion.\nVentricles & Extra-axial spaces: Normal in size and configuration.\nMidline Structures: No midline shift.\nVisualized Osseous Structures: Unremarkable.\n\nIMPRESSION:\n1. Unremarkable MRI of the brain.\n2. No evidence of acute intracranial pathology." },
  { id: 't2', name: 'Acute Infarct Protocol', content: "CLINICAL INDICATION: Suspected Stroke.\n\nTECHNIQUE: Stroke protocol MRI including DWI/ADC.\n\nFINDINGS:\nBrain Parenchyma: Restricted diffusion noted in the [Territory], consistent with acute infarction.\nVentricles & Extra-axial spaces: Normal.\n\nIMPRESSION:\n1. Acute infarction in the [Territory]." },
];

const INITIAL_IMAGES = [
  { id: 'img1', name: 'Axial T1', url: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&q=80&w=200&h=200' },
  { id: 'img2', name: 'Sagittal T2', url: 'https://images.unsplash.com/photo-1530497610245-94d3c16cda28?auto=format&fit=crop&q=80&w=200&h=200' }
];

// --- Main Page Component ---

const RadiologyReport = () => {
  const [reportText, setReportText] = useState('');
  const [attachedImages, setAttachedImages] = useState(INITIAL_IMAGES);
  const [isSending, setIsSending] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleTemplateSelect = (e) => {
    const template = TEMPLATES.find(t => t.id === e.target.value);
    if (template) setReportText(template.content);
  };

  const handleSend = () => {
    setIsSending(true);
    setTimeout(() => {
      setIsSending(false);
      setIsSuccess(true);
      setTimeout(() => setIsSuccess(false), 3000);
    }, 1500);
  };

  const removeImage = (id) => {
    setAttachedImages(attachedImages.filter(img => img.id !== id));
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 max-w-[1500px] mx-auto">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Diagnostic Reporting</h1>
          <p className="text-slate-500 text-sm font-medium mt-1">Draft radiological findings, attach keyframes, and route to referring physicians.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-5 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl text-sm font-bold hover:bg-slate-50 transition-colors shadow-sm flex items-center gap-2">
            <Maximize2 size={18} /> Open PACS Viewer
          </button>
        </div>
      </div>

      <div className="max-w-[1500px] mx-auto grid grid-cols-1 xl:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: Context & Images (4 cols) */}
        <div className="xl:col-span-4 space-y-6">
          
          {/* Patient Context Card */}
          <div className="bg-white rounded-[2rem] border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex justify-between items-start">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-indigo-600 text-white rounded-xl shadow-sm">
                  <Activity size={20} />
                </div>
                <div>
                  <h2 className="text-sm font-black text-slate-900 uppercase tracking-widest">{SCAN_CONTEXT.modality} Study</h2>
                  <p className="text-[10px] font-bold text-slate-400 mt-0.5">{SCAN_CONTEXT.id}</p>
                </div>
              </div>
              <span className="bg-indigo-100 text-indigo-700 px-2 py-1 rounded text-[10px] font-black uppercase tracking-wider">
                In Review
              </span>
            </div>

            <div className="p-6 space-y-6">
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Patient Info</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
                    <User size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">{SCAN_CONTEXT.patient}</h3>
                    <p className="text-xs font-medium text-slate-500">{SCAN_CONTEXT.uhid} • {SCAN_CONTEXT.age}, {SCAN_CONTEXT.gender}</p>
                  </div>
                </div>
              </div>

              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Study Description</p>
                <p className="text-lg font-black text-indigo-700 leading-tight">{SCAN_CONTEXT.scanType}</p>
                <p className="text-xs font-medium text-slate-500 mt-1">Conducted: {SCAN_CONTEXT.date}</p>
              </div>

              <div className="bg-amber-50 border border-amber-200 p-4 rounded-2xl flex items-start gap-3">
                 <AlertCircle size={18} className="text-amber-500 shrink-0 mt-0.5" />
                 <div>
                   <p className="text-[10px] font-black text-amber-800 uppercase tracking-widest mb-1">Clinical Indication</p>
                   <p className="text-sm text-amber-900 font-medium">"{SCAN_CONTEXT.clinicalNotes}"</p>
                 </div>
              </div>

              <div className="border-t border-slate-100 pt-4 flex items-center gap-3">
                <div className="p-2 bg-slate-50 text-slate-400 rounded-lg"><Stethoscope size={16}/></div>
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Referring Physician</p>
                  <p className="text-sm font-bold text-slate-800">{SCAN_CONTEXT.referringDoctor}</p>
                  <p className="text-xs text-slate-500">{SCAN_CONTEXT.department}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Key Images / Attachments */}
          <div className="bg-white rounded-[2rem] border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-5 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
              <h2 className="text-sm font-black text-slate-800 uppercase tracking-widest flex items-center gap-2">
                <ImageIcon size={18} className="text-indigo-600" /> Attached Keyframes
              </h2>
              <span className="bg-slate-200 text-slate-600 px-2 py-0.5 rounded text-[10px] font-bold">{attachedImages.length} Images</span>
            </div>
            <div className="p-5 grid grid-cols-2 gap-3">
              <AnimatePresence>
                {attachedImages.map(img => (
                  <motion.div key={img.id} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="relative group rounded-xl overflow-hidden border-2 border-slate-100">
                    <img src={img.url} alt={img.name} className="w-full h-24 object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-900/80 to-transparent p-2 pt-6">
                      <p className="text-[10px] font-bold text-white truncate">{img.name}</p>
                    </div>
                    <button onClick={() => removeImage(img.id)} className="absolute top-1 right-1 p-1 bg-rose-500 text-white rounded-md opacity-0 group-hover:opacity-100 transition-opacity shadow-sm hover:bg-rose-600">
                      <X size={12} />
                    </button>
                  </motion.div>
                ))}
              </AnimatePresence>
              
              <button className="h-24 border-2 border-dashed border-slate-300 rounded-xl flex flex-col items-center justify-center text-slate-400 hover:text-indigo-600 hover:border-indigo-400 hover:bg-indigo-50 transition-all">
                <Plus size={24} className="mb-1" />
                <span className="text-[10px] font-bold uppercase tracking-widest">Attach Slice</span>
              </button>
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: Reporting Editor (8 cols) */}
        <div className="xl:col-span-8">
          <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-xl overflow-hidden flex flex-col min-h-[800px] sticky top-8">
            
            {/* Editor Toolbar */}
            <div className="p-4 border-b border-slate-100 bg-slate-50 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <div className="relative flex-1 sm:w-64">
                  <LayoutTemplate className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                  <select 
                    onChange={handleTemplateSelect} defaultValue=""
                    className="w-full pl-9 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none text-sm font-bold text-slate-700 appearance-none shadow-sm cursor-pointer"
                  >
                    <option value="" disabled>Load Standard Template...</option>
                    {TEMPLATES.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                  </select>
                </div>
                <button className="p-2.5 bg-white border border-slate-200 text-slate-600 rounded-xl hover:bg-slate-100 transition-colors shadow-sm" title="Insert Smart Tag">
                  <Hash size={18} />
                </button>
              </div>

              <button className="px-4 py-2.5 bg-rose-50 text-rose-600 border border-rose-100 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-rose-100 transition-colors flex items-center gap-2">
                <Mic size={16} /> Start Dictation
              </button>
            </div>

            {/* Text Editor Area */}
            <div className="flex-1 p-8 relative">
              <textarea
                value={reportText}
                onChange={(e) => setReportText(e.target.value)}
                placeholder="Begin typing diagnostic report, load a template, or start voice dictation..."
                className="w-full h-full min-h-[400px] bg-transparent border-none outline-none resize-none text-slate-800 text-sm leading-relaxed placeholder:text-slate-300 font-mono"
              />
              
              {/* Optional: Visual indicator of draft status */}
              <div className="absolute bottom-4 right-8 flex items-center gap-2 text-slate-300">
                <CheckCircle2 size={14} />
                <span className="text-[10px] font-bold uppercase tracking-widest">Draft Saved Locally</span>
              </div>
            </div>

            {/* Action Footer */}
            <div className="p-6 bg-slate-900 border-t border-slate-800 text-white rounded-t-3xl shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.3)]">
              <AnimatePresence mode="wait">
                {isSuccess ? (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                    className="flex items-center justify-center gap-3 py-3 text-emerald-400 font-bold"
                  >
                    <CheckCircle2 size={24} />
                    Report Signed and Routed to {SCAN_CONTEXT.referringDoctor}
                  </motion.div>
                ) : (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                    className="flex flex-col sm:flex-row gap-4 justify-between items-center"
                  >
                    <div className="flex items-center gap-3 w-full sm:w-auto">
                      <button className="flex-1 sm:flex-none px-6 py-4 bg-white/10 hover:bg-white/20 border border-white/10 rounded-2xl text-sm font-bold transition-all flex items-center justify-center gap-2">
                        <Save size={18} /> Save as Draft
                      </button>
                      <button className="p-4 bg-white/10 hover:bg-white/20 border border-white/10 rounded-2xl transition-all" title="Add Attachment">
                        <Paperclip size={18} />
                      </button>
                    </div>

                    <button 
                      onClick={handleSend} disabled={isSending || !reportText}
                      className="w-full sm:w-auto px-8 py-4 bg-emerald-600 text-white rounded-2xl font-black text-sm shadow-lg shadow-emerald-900/50 hover:bg-emerald-500 transition-all flex items-center justify-center gap-2 disabled:bg-slate-700 disabled:text-slate-400 disabled:shadow-none"
                    >
                      {isSending ? (
                        <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <><Send size={18} /> Sign & Send to {SCAN_CONTEXT.referringDoctor}</>
                      )}
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default RadiologyReport;