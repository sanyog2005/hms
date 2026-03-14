import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, Download, Image as ImageIcon, 
  Share2, FileText, CheckCircle2, 
  Clock, Maximize2, ShieldCheck, 
  User, Activity, Waves, Bone, Layers, Info
} from 'lucide-react';

// --- Mock Data ---
const RADIOLOGY_SCANS = [
  { 
    id: 'RAD-2026-092', modality: 'MRI Brain w/ Contrast', category: 'MRI',
    date: 'Mar 12, 2026', doctor: 'Dr. Alok Sengupta', department: 'Radiology',
    status: 'Final Report',
    findings: 'Brain parenchyma shows normal volume and signal intensity. Ventricles and extra-axial spaces are normal in size and configuration. No acute infarct, hemorrhage, or mass lesion.',
    impression: 'Unremarkable MRI Brain. No evidence of acute intracranial pathology.',
    images: [
      'https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&q=80&w=600&h=400',
      'https://images.unsplash.com/photo-1530497610245-94d3c16cda28?auto=format&fit=crop&q=80&w=600&h=400',
      'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=600&h=400'
    ]
  },
  { 
    id: 'RAD-2025-442', modality: 'X-Ray Chest PA View', category: 'X-Ray',
    date: 'Nov 20, 2025', doctor: 'Dr. Vikram Das', department: 'Pulmonology',
    status: 'Final Report',
    findings: 'Both lung fields are clear. Heart size is strictly within normal limits. Both CP angles are acute and clear. Bony thorax appears intact.',
    impression: 'Normal Chest Radiograph.',
    images: [
      'https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&q=80&w=600&h=400'
    ]
  },
  { 
    id: 'RAD-2024-118', modality: 'USG Whole Abdomen', category: 'Ultrasound',
    date: 'Jun 05, 2024', doctor: 'Dr. Sarah Jenkins', department: 'Gastroenterology',
    status: 'Final Report',
    findings: 'Liver is normal in size and echotexture. No focal lesion seen. Gall bladder is well distended and echo-free. Kidneys, Spleen, and Pancreas are normal.',
    impression: 'Normal study of the abdomen and pelvis.',
    images: [
      'https://images.unsplash.com/photo-1581594549595-35f6edc7b762?auto=format&fit=crop&q=80&w=600&h=400'
    ]
  }
];

// --- Helper Functions ---
const getCategoryIcon = (category) => {
  switch(category) {
    case 'MRI': return Layers;
    case 'X-Ray': return Bone;
    case 'Ultrasound': return Waves;
    default: return ImageIcon;
  }
};

const getCategoryColor = (category) => {
  switch(category) {
    case 'MRI': return 'bg-purple-100 text-purple-600 border-purple-200';
    case 'X-Ray': return 'bg-blue-100 text-blue-600 border-blue-200';
    case 'Ultrasound': return 'bg-emerald-100 text-emerald-600 border-emerald-200';
    default: return 'bg-indigo-100 text-indigo-600 border-indigo-200';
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

const RadiologyImages = () => {
  const [filter, setFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeScanId, setActiveScanId] = useState(RADIOLOGY_SCANS[0].id);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const activeScan = useMemo(() => RADIOLOGY_SCANS.find(s => s.id === activeScanId), [activeScanId]);

  const filteredScans = useMemo(() => {
    return RADIOLOGY_SCANS.filter(s => {
      const matchesSearch = s.modality.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            s.doctor.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesFilter = filter === 'All' || s.category === filter;
      return matchesSearch && matchesFilter;
    });
  }, [searchQuery, filter]);

  // Handle Scan Change - Reset Image Index
  const handleScanSelect = (id) => {
    setActiveScanId(id);
    setActiveImageIndex(0);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 max-w-[1400px] mx-auto">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Radiology & Imaging</h1>
          <p className="text-slate-500 text-sm font-medium mt-1">View your X-rays, MRIs, and diagnostic reports securely.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-5 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl text-sm font-bold shadow-sm hover:bg-slate-50 transition-all flex items-center gap-2">
            <Share2 size={18} /> Share Scans
          </button>
          <button className="px-6 py-2.5 bg-purple-600 text-white rounded-xl text-sm font-bold shadow-md shadow-purple-200 hover:bg-purple-700 transition-all flex items-center gap-2">
            <Download size={18} /> Download DICOM Folder
          </button>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto">
        
        {/* KPI STATS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard title="Total Scans" value={`0${RADIOLOGY_SCANS.length}`} subtitle="Digital archive" icon={ImageIcon} color="bg-purple-500" />
          <StatCard title="Recent Scan" value="Mar 12" subtitle="MRI Brain" icon={Layers} color="bg-indigo-500" />
          <StatCard title="Reports Available" value={`0${RADIOLOGY_SCANS.length}`} subtitle="Radiologist Verified" icon={FileText} color="bg-emerald-500" />
          <StatCard title="DICOM Access" value="Active" subtitle="Full Resolution" icon={CheckCircle2} color="bg-blue-500" />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
          
          {/* LEFT COLUMN: Scan Ledger (5 cols) */}
          <div className="xl:col-span-5 space-y-6">
            
            {/* Filters & Search */}
            <div className="bg-white p-4 rounded-[2rem] border border-slate-200 shadow-sm space-y-4">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" placeholder="Search modality (e.g. MRI)..." 
                  value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500/20 outline-none text-sm transition-all font-medium"
                />
              </div>
              <div className="flex gap-2 overflow-x-auto pb-1 custom-scrollbar">
                {['All', 'MRI', 'X-Ray', 'Ultrasound'].map(t => (
                  <button 
                    key={t} onClick={() => setFilter(t)}
                    className={`px-5 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all shrink-0 ${
                      filter === t ? 'bg-purple-600 text-white shadow-md' : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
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
                <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Imaging History</span>
                <span className="bg-purple-100 text-purple-700 py-0.5 px-2 rounded-full text-[10px] font-bold">{filteredScans.length} Found</span>
              </div>
              
              <div className="flex-1 overflow-y-auto custom-scrollbar p-3 space-y-2">
                <AnimatePresence>
                  {filteredScans.map(scan => {
                    const isActive = activeScanId === scan.id;
                    const Icon = getCategoryIcon(scan.category);
                    const colorClasses = getCategoryColor(scan.category);

                    return (
                      <motion.button
                        key={scan.id}
                        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }}
                        onClick={() => handleScanSelect(scan.id)}
                        className={`w-full text-left p-4 rounded-2xl transition-all flex items-start justify-between border-2 group ${
                          isActive ? 'bg-purple-50/50 border-purple-600 shadow-sm ring-2 ring-purple-50' : 'bg-white border-slate-100 hover:border-purple-200 hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-start gap-4">
                          <div className={`p-3 rounded-xl shrink-0 transition-colors ${
                            isActive ? 'bg-purple-600 text-white shadow-md' : colorClasses
                          }`}>
                            <Icon size={20}/>
                          </div>
                          <div>
                            <h3 className={`font-black text-sm mb-0.5 ${isActive ? 'text-purple-900' : 'text-slate-900'}`}>{scan.modality}</h3>
                            <p className={`text-[10px] font-bold uppercase tracking-widest ${isActive ? 'text-purple-600' : 'text-slate-500'} mb-1`}>{scan.category}</p>
                            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">{scan.date}</p>
                          </div>
                        </div>
                        <div className="text-right shrink-0 pl-2">
                          <span className={`inline-block mb-2 px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-wider border ${
                            isActive ? 'bg-emerald-500 text-white border-emerald-500' : 'bg-emerald-50 text-emerald-600 border-emerald-200'
                          }`}>
                            {scan.status}
                          </span>
                        </div>
                      </motion.button>
                    );
                  })}
                </AnimatePresence>

                {filteredScans.length === 0 && (
                  <div className="py-20 text-center text-slate-400">
                    <ImageIcon size={40} className="mx-auto mb-3 opacity-20" />
                    <p className="font-bold">No scans found</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Interactive Viewer (7 cols) */}
          <div className="xl:col-span-7">
            <AnimatePresence mode="wait">
              {activeScan ? (
                <motion.div
                  key={activeScan.id}
                  initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                  className="bg-white rounded-[2.5rem] border border-slate-200 shadow-xl overflow-hidden flex flex-col sticky top-8 min-h-[700px]"
                >
                  
                  {/* Gallery Viewer Area */}
                  <div className="bg-slate-900 text-white relative flex flex-col items-center">
                    
                    {/* Top Overlay Actions */}
                    <div className="absolute top-0 inset-x-0 p-6 flex justify-between items-start z-10 bg-gradient-to-b from-slate-900/80 to-transparent">
                      <div>
                        <span className={`inline-flex px-3 py-1 border rounded-lg text-[10px] font-black uppercase tracking-widest mb-2 ${getCategoryColor(activeScan.category).replace('text-', 'text-').replace('border-', 'border-').replace('bg-', 'bg-').replace('100', '500/20').replace('200', '500/30')}`}>
                          {activeScan.category} SCAN
                        </span>
                        <h2 className="text-xl font-black drop-shadow-md">{activeScan.modality}</h2>
                        <p className="text-xs font-bold text-slate-300 drop-shadow-md">{activeScan.date}</p>
                      </div>
                      <div className="flex gap-2">
                        <button className="p-2 bg-white/10 hover:bg-white/20 rounded-lg backdrop-blur-sm transition-colors border border-white/10" title="Full Screen Viewer">
                          <Maximize2 size={16} />
                        </button>
                      </div>
                    </div>

                    {/* Main Image Display */}
                    <div className="w-full aspect-[4/3] flex items-center justify-center bg-black overflow-hidden relative group">
                      <AnimatePresence mode="wait">
                        <motion.img 
                          key={`${activeScan.id}-${activeImageIndex}`}
                          src={activeScan.images[activeImageIndex]} 
                          alt="Radiology Scan" 
                          initial={{ opacity: 0, scale: 0.98 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="w-full h-full object-contain cursor-crosshair mix-blend-screen"
                        />
                      </AnimatePresence>
                      {/* Simulated overlay stats */}
                      <div className="absolute bottom-4 right-4 text-[10px] font-mono text-white/50 text-right opacity-0 group-hover:opacity-100 transition-opacity">
                        <p>WL: 120 WW: 300</p>
                        <p>Slice {activeImageIndex + 1}/{activeScan.images.length}</p>
                      </div>
                    </div>

                    {/* Thumbnail Strip */}
                    {activeScan.images.length > 1 && (
                      <div className="w-full p-4 bg-slate-950 flex gap-3 overflow-x-auto custom-scrollbar">
                        {activeScan.images.map((img, idx) => (
                          <button 
                            key={idx}
                            onClick={() => setActiveImageIndex(idx)}
                            className={`relative w-20 h-20 rounded-xl overflow-hidden shrink-0 border-2 transition-all ${
                              activeImageIndex === idx ? 'border-purple-500 shadow-[0_0_15px_rgba(168,85,247,0.4)] scale-105' : 'border-white/10 opacity-50 hover:opacity-100'
                            }`}
                          >
                            <img src={img} className="w-full h-full object-cover" alt="Thumbnail" />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Clinical Report Area */}
                  <div className="flex-1 flex flex-col p-8 overflow-y-auto bg-slate-50/50">
                    
                    <div className="flex justify-between items-center mb-6 pb-4 border-b border-slate-200">
                       <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest flex items-center gap-2">
                         <FileText className="text-purple-600" size={18}/> Radiologist Report
                       </h3>
                       <div className="flex items-center gap-2 text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-200">
                         <ShieldCheck size={14}/> Verified by {activeScan.doctor}
                       </div>
                    </div>

                    {/* Simplified Impressions Box for Patient */}
                    <div className="bg-purple-50/50 border border-purple-100 p-5 rounded-2xl mb-6 flex items-start gap-3 shadow-sm">
                       <Info className="text-purple-500 shrink-0 mt-0.5" size={20}/>
                       <div>
                         <p className="text-[10px] font-black text-purple-800 uppercase tracking-widest mb-1">Final Impression (Summary)</p>
                         <p className="text-base font-black text-purple-900 leading-relaxed">{activeScan.impression}</p>
                       </div>
                    </div>

                    {/* Detailed Findings */}
                    <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm mb-6">
                      <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Detailed Observations</h4>
                      <p className="text-sm font-medium text-slate-700 leading-relaxed">
                        {activeScan.findings}
                      </p>
                    </div>

                    {/* Action */}
                    <div className="mt-auto">
                      <button className="w-full py-4 bg-white border border-slate-200 text-slate-700 rounded-2xl font-black text-sm shadow-sm hover:bg-slate-50 transition-all flex items-center justify-center gap-2">
                        <Download size={18}/> Download PDF Report
                      </button>
                    </div>

                  </div>

                </motion.div>
              ) : (
                <div className="flex h-[700px] flex-col items-center justify-center bg-slate-100/50 rounded-[2.5rem] border-2 border-dashed border-slate-200 text-center p-12">
                   <ImageIcon size={64} className="text-slate-200 mb-4" />
                   <h3 className="text-slate-400 font-bold uppercase tracking-widest">No Scan Selected</h3>
                   <p className="text-slate-300 text-sm mt-2">Select a radiology scan from the left panel to view the images and diagnostic report.</p>
                </div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </div>
  );
};

export default RadiologyImages;