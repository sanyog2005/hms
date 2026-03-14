import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  UploadCloud, FileImage, FileCode, CheckCircle2, 
  AlertCircle, Search, X, Layers, HardDrive, 
  Activity, User, Clock, ChevronRight, Stethoscope,ShieldCheck,
  Database, Loader2
} from 'lucide-react';

// --- Mock Data ---
const PENDING_ORDERS = [
  { id: 'REQ-8801', patient: 'Vikram Malhotra', uhid: 'UHID-3391', scanType: 'MRI Brain w/ Contrast', modality: 'MRI' },
  { id: 'REQ-8803', patient: 'David D Souza', uhid: 'UHID-2204', scanType: 'CT Thorax (HRCT)', modality: 'CT Scan' },
  { id: 'REQ-8804', patient: 'Smriti Irani', uhid: 'UHID-1120', scanType: 'X-Ray Knee AP/LAT', modality: 'X-Ray' },
];

const RECENT_STUDIES = [
  { id: 'STD-0992', patient: 'Ananya Joshi', scanType: 'USG Whole Abdomen', files: 45, size: '142 MB', status: 'Ready for Review', time: '10 mins ago' },
  { id: 'STD-0991', patient: 'Rajesh Kumar', scanType: 'MRI Cervical Spine', files: 312, size: '1.2 GB', status: 'Processing 3D', time: '1 hr ago' },
  { id: 'STD-0988', patient: 'Sarah Williams', scanType: 'CT Angiography', files: 540, size: '2.4 GB', status: 'Archived (PACS)', time: 'Yesterday' },
];

// --- Main Page Component ---

const ImagingUpload = () => {
  const [selectedOrder, setSelectedOrder] = useState(PENDING_ORDERS[0]);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadQueue, setUploadQueue] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const fileInputRef = useRef(null);

  // Simulated Upload Logic
  const simulateUpload = () => {
    const newBatch = {
      id: `BATCH-${Math.floor(Math.random() * 10000)}`,
      name: `${selectedOrder.uhid}_${selectedOrder.modality}_Series.zip`,
      type: 'DICOM Archive',
      size: `${(Math.random() * 500 + 100).toFixed(1)} MB`,
      progress: 0,
      status: 'uploading'
    };

    setUploadQueue(prev => [newBatch, ...prev]);

    // Animate progress
    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += Math.random() * 15;
      if (currentProgress >= 100) {
        currentProgress = 100;
        clearInterval(interval);
        setUploadQueue(prev => prev.map(q => 
          q.id === newBatch.id ? { ...q, progress: 100, status: 'completed' } : q
        ));
      } else {
        setUploadQueue(prev => prev.map(q => 
          q.id === newBatch.id ? { ...q, progress: currentProgress } : q
        ));
      }
    }, 400);
  };

  const handleDragOver = (e) => { e.preventDefault(); setIsDragging(true); };
  const handleDragLeave = (e) => { e.preventDefault(); setIsDragging(false); };
  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    simulateUpload(); // In a real app, you'd process e.dataTransfer.files here
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 max-w-[1400px] mx-auto">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Imaging & DICOM Upload</h1>
          <p className="text-slate-500 text-sm font-medium mt-1">Upload and link high-resolution diagnostic imagery to patient records via PACS.</p>
        </div>
        <div className="flex items-center gap-4 bg-white px-4 py-2.5 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-2 border-r border-slate-200 pr-4">
            <HardDrive size={18} className="text-indigo-500" />
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Local Storage</p>
              <p className="text-xs font-bold text-slate-700 mt-0.5">2.4 TB Free</p>
            </div>
          </div>
          <div className="flex items-center gap-2 pl-2">
            <Database size={18} className="text-emerald-500" />
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">PACS Server</p>
              <p className="text-xs font-bold text-emerald-600 mt-0.5">Connected</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto grid grid-cols-1 xl:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: Upload Workspace (7 cols) */}
        <div className="xl:col-span-7 space-y-6">
          
          {/* Step 1: Context Linker */}
          <div className="bg-white rounded-[2rem] border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-5 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
              <h2 className="text-sm font-black text-slate-800 uppercase tracking-widest flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center text-xs">1</span>
                Link to Patient Order
              </h2>
            </div>
            <div className="p-6">
              <div className="relative mb-4">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" placeholder="Search by UHID or Scan Request ID..." 
                  value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none text-sm font-medium transition-all"
                />
              </div>

              {/* Selected Order Context */}
              <div className="p-4 rounded-2xl border-2 border-indigo-600 bg-indigo-50 shadow-sm shadow-indigo-100 flex items-start justify-between">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white text-indigo-600 rounded-xl shadow-sm border border-indigo-100 shrink-0">
                    <Activity size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-indigo-500 uppercase tracking-widest mb-1">Target Order: {selectedOrder.id}</p>
                    <h3 className="text-lg font-black text-slate-900">{selectedOrder.patient} <span className="text-sm text-slate-500 font-medium">({selectedOrder.uhid})</span></h3>
                    <p className="text-sm font-bold text-indigo-700 mt-0.5">{selectedOrder.scanType}</p>
                  </div>
                </div>
                <button className="text-xs font-bold text-indigo-600 hover:underline">Change</button>
              </div>
            </div>
          </div>

          {/* Step 2: Dropzone */}
          <div className="bg-white rounded-[2rem] border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-5 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
              <h2 className="text-sm font-black text-slate-800 uppercase tracking-widest flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center text-xs">2</span>
                Upload Imaging Files
              </h2>
              <div className="flex gap-2">
                <span className="bg-slate-200 text-slate-600 px-2 py-0.5 rounded text-[10px] font-bold uppercase">.DCM</span>
                <span className="bg-slate-200 text-slate-600 px-2 py-0.5 rounded text-[10px] font-bold uppercase">.ZIP</span>
                <span className="bg-slate-200 text-slate-600 px-2 py-0.5 rounded text-[10px] font-bold uppercase">.JPG</span>
              </div>
            </div>
            
            <div className="p-6">
              <div 
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => simulateUpload()}
                className={`relative border-2 border-dashed rounded-[2rem] p-12 text-center flex flex-col items-center justify-center transition-all cursor-pointer overflow-hidden ${
                  isDragging 
                  ? 'border-indigo-500 bg-indigo-50/80 scale-[1.02]' 
                  : 'border-slate-300 bg-slate-50 hover:bg-slate-100 hover:border-indigo-400'
                }`}
              >
                <div className={`p-4 rounded-full mb-4 transition-colors duration-300 ${isDragging ? 'bg-indigo-600 text-white scale-110 shadow-lg' : 'bg-white text-indigo-500 shadow-sm'}`}>
                  <UploadCloud size={36} />
                </div>
                <h3 className="text-xl font-black text-slate-900 mb-2">
                  {isDragging ? 'Drop DICOM files here' : 'Drag & Drop Study Files'}
                </h3>
                <p className="text-sm text-slate-500 font-medium max-w-sm">
                  Upload complete DICOM directories, individual slices, or zipped archives directly to the PACS server.
                </p>
                
                <button className="mt-6 px-6 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-700 shadow-sm hover:text-indigo-600 transition-colors">
                  Browse Local Machine
                </button>
              </div>
            </div>
          </div>

          {/* Step 3: Upload Queue */}
          <AnimatePresence>
            {uploadQueue.length > 0 && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
                className="bg-white rounded-[2rem] border border-slate-200 shadow-sm overflow-hidden"
              >
                <div className="p-5 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
                  <h2 className="text-sm font-black text-slate-800 uppercase tracking-widest flex items-center gap-2">
                    <Layers size={18} className="text-indigo-600" /> Transfer Queue
                  </h2>
                  <span className="bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full text-[10px] font-bold">{uploadQueue.length} Batches</span>
                </div>
                
                <div className="p-2 space-y-2 max-h-[300px] overflow-y-auto custom-scrollbar">
                  <AnimatePresence>
                    {uploadQueue.map(item => (
                      <motion.div 
                        key={item.id}
                        initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
                        className="p-4 rounded-2xl border border-slate-100 bg-slate-50 flex items-center gap-4"
                      >
                        <div className={`p-3 rounded-xl shrink-0 ${item.status === 'completed' ? 'bg-emerald-100 text-emerald-600' : 'bg-blue-100 text-blue-600'}`}>
                          {item.status === 'completed' ? <CheckCircle2 size={20} /> : <Loader2 size={20} className="animate-spin" />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex justify-between items-start mb-1">
                            <h4 className="font-bold text-slate-900 text-sm truncate">{item.name}</h4>
                            <span className="text-xs font-bold text-slate-500 shrink-0">{item.size}</span>
                          </div>
                          
                          {/* Progress Bar */}
                          <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden mb-1.5">
                            <motion.div 
                              className={`h-full rounded-full ${item.status === 'completed' ? 'bg-emerald-500' : 'bg-blue-500'}`}
                              initial={{ width: 0 }}
                              animate={{ width: `${item.progress}%` }}
                              transition={{ ease: "linear", duration: 0.2 }}
                            />
                          </div>
                          
                          <div className="flex justify-between items-center">
                            <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">{item.type}</p>
                            <p className={`text-[10px] font-black uppercase tracking-widest ${item.status === 'completed' ? 'text-emerald-600' : 'text-blue-600'}`}>
                              {item.status === 'completed' ? 'Verified in PACS' : `${Math.round(item.progress)}% Uploaded`}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* RIGHT COLUMN: Recent Studies (5 cols) */}
        <div className="xl:col-span-5 space-y-6">
          <div className="bg-slate-900 rounded-[2.5rem] border border-slate-800 shadow-xl overflow-hidden flex flex-col min-h-[700px]">
            <div className="p-8 pb-6 border-b border-white/10 relative overflow-hidden">
              <div className="relative z-10 flex justify-between items-center">
                <h2 className="text-xl font-black text-white flex items-center gap-2">
                  <FileImage size={22} className="text-indigo-400" /> Study Archive
                </h2>
                <button className="text-[10px] font-black uppercase text-indigo-400 hover:text-indigo-300 transition-colors tracking-widest bg-white/10 px-3 py-1.5 rounded-lg border border-white/10">
                  View All
                </button>
              </div>
              {/* Background Graphic */}
              <Layers size={120} className="absolute -right-6 -bottom-6 text-white/5 rotate-12" />
            </div>

            <div className="p-4 flex-1 overflow-y-auto custom-scrollbar space-y-3">
              {RECENT_STUDIES.map((study) => (
                <div key={study.id} className="bg-white/5 border border-white/10 p-5 rounded-2xl hover:bg-white/10 transition-colors group cursor-pointer">
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex items-center gap-3">
                       <div className="w-10 h-10 rounded-full bg-indigo-500/20 text-indigo-300 flex items-center justify-center border border-indigo-500/30">
                         <User size={16} />
                       </div>
                       <div>
                         <h3 className="font-bold text-white text-sm">{study.patient}</h3>
                         <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">{study.id}</p>
                       </div>
                    </div>
                    <span className="text-[10px] font-bold text-slate-500 bg-slate-800 px-2 py-1 rounded-md">{study.time}</span>
                  </div>

                  <div className="bg-black/20 rounded-xl p-3 mb-4 border border-white/5">
                    <p className="text-sm font-black text-indigo-100">{study.scanType}</p>
                    <div className="flex items-center gap-3 mt-1.5 text-xs font-medium text-slate-400">
                      <span className="flex items-center gap-1"><Layers size={12}/> {study.files} Slices</span>
                      <span className="flex items-center gap-1"><HardDrive size={12}/> {study.size}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-[9px] font-black uppercase tracking-wider border ${
                      study.status.includes('Ready') ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30' :
                      study.status.includes('Processing') ? 'bg-blue-500/20 text-blue-300 border-blue-500/30' :
                      'bg-slate-700/50 text-slate-300 border-slate-600/50'
                    }`}>
                      {study.status.includes('Ready') ? <CheckCircle2 size={10}/> : study.status.includes('Processing') ? <Loader2 size={10} className="animate-spin"/> : <Database size={10}/>}
                      {study.status}
                    </span>
                    <button className="text-white opacity-0 group-hover:opacity-100 transition-opacity p-2 bg-indigo-600 rounded-lg hover:bg-indigo-500">
                       <ChevronRight size={16}/>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-6 bg-slate-900 border-t border-white/10 text-center">
              <p className="text-xs text-slate-400 flex items-center justify-center gap-2">
                <ShieldCheck size={14} className="text-emerald-500"/> End-to-End DICOM Encryption Active
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ImagingUpload;