import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  RefreshCw, Search, Download, FileText, 
  ChevronRight, AlertCircle, CheckCircle2, 
  TrendingUp, TrendingDown, DollarSign, 
  Filter, X, Copy, ShieldAlert, BookOpen
} from 'lucide-react';

// --- Mock Data ---
const SPECIALTIES = ['All', 'General Surgery', 'Cardiology', 'Orthopedics', 'Oncology', 'Neurology'];

const MOCK_PACKAGES = [
  { 
    code: 'S120034', 
    name: 'Appendicectomy - Open', 
    specialty: 'General Surgery', 
    govtRate: 18500, 
    hospitalRate: 22000, 
    preAuth: false,
    status: 'Active',
    docs: ['Clinical Notes', 'USG Abdomen Report'],
    description: 'Surgical removal of the vermiform appendix through an incision in the lower right abdomen.'
  },
  { 
    code: 'C400121', 
    name: 'Angioplasty (Single Stent)', 
    specialty: 'Cardiology', 
    govtRate: 65000, 
    hospitalRate: 62000, 
    preAuth: true,
    status: 'Active',
    docs: ['CAG Report', 'ECG', 'Echo'],
    description: 'Procedure to restore blood flow through the artery. Includes one drug-eluting stent.'
  },
  { 
    code: 'O500221', 
    name: 'Total Knee Replacement (Unilateral)', 
    specialty: 'Orthopedics', 
    govtRate: 95000, 
    hospitalRate: 110000, 
    preAuth: true,
    status: 'Active',
    docs: ['X-Ray Knee (Standing)', 'MRI (Optional)'],
    description: 'Surgical procedure to replace the weight-bearing surfaces of the knee joint.'
  },
  { 
    code: 'N300110', 
    name: 'Craniotomy for Hematoma', 
    specialty: 'Neurology', 
    govtRate: 45000, 
    hospitalRate: 55000, 
    preAuth: true,
    status: 'Review',
    docs: ['CT Brain', 'Neurology Clearance'],
    description: 'Surgical opening into the skull to remove a hematoma.'
  },
  { 
    code: 'G100200', 
    name: 'Hernioplasty - Inguinal', 
    specialty: 'General Surgery', 
    govtRate: 22000, 
    hospitalRate: 20000, 
    preAuth: false,
    status: 'Active',
    docs: ['USG Scrotum/Groin'],
    description: 'Surgical repair of a hernia using a mesh.'
  },
];

const PackageMaster = () => {
  const [packages, setPackages] = useState(MOCK_PACKAGES);
  const [selectedPkg, setSelectedPkg] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('All');
  const [isSyncing, setIsSyncing] = useState(false);

  // --- Actions ---

  const handleSync = () => {
    setIsSyncing(true);
    // Simulate Network Request
    setTimeout(() => {
      setIsSyncing(false);
      // Simulate adding a new package
      setPackages(prev => [
        { 
          code: `NEW${Math.floor(Math.random()*1000)}`, 
          name: 'Newly Synced Procedure', 
          specialty: 'General Surgery', 
          govtRate: 15000, 
          hospitalRate: 15000, 
          preAuth: false, 
          status: 'Active',
          docs: ['Standard Form'],
          description: 'Automatically fetched from NIC server.'
        }, 
        ...prev
      ]);
    }, 2000);
  };

  const filteredData = useMemo(() => {
    return packages.filter(pkg => {
      const matchesSearch = pkg.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            pkg.code.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesTab = activeTab === 'All' || pkg.specialty === activeTab;
      return matchesSearch && matchesTab;
    });
  }, [packages, searchTerm, activeTab]);

  // --- Sub-Components ---

  const RateGap = ({ govt, hosp }) => {
    const diff = govt - hosp;
    const isLoss = diff < 0;
    const percent = Math.round((Math.abs(diff) / hosp) * 100);

    return (
      <div className={`flex flex-col items-end text-xs ${isLoss ? 'text-red-500' : 'text-emerald-600'}`}>
        <span className="font-bold flex items-center gap-1">
          {isLoss ? <TrendingDown size={12} /> : <TrendingUp size={12} />}
          {Math.abs(diff).toLocaleString('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 })}
        </span>
        <span className="opacity-75">{percent}% {isLoss ? 'Deficit' : 'Surplus'}</span>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50/50 p-6 font-sans text-gray-800 flex gap-6">
      
      {/* --- MAIN CONTENT AREA --- */}
      <div className="flex-1 flex flex-col h-[calc(100vh-3rem)]">
        
        {/* Header */}
        <div className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
              <BookOpen className="text-indigo-600" /> PM-JAY Package Master
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              HBP 2.2 Guidelines • Last Synced: <span className="font-mono text-gray-700">Today, 09:30 AM</span>
            </p>
          </div>
          <div className="flex gap-3">
             <button 
              onClick={handleSync}
              disabled={isSyncing}
              className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition shadow-sm text-sm font-medium"
            >
              <RefreshCw size={16} className={isSyncing ? "animate-spin text-indigo-600" : ""} /> 
              {isSyncing ? 'Syncing NIC...' : 'Sync Database'}
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition shadow-lg shadow-emerald-200 text-sm font-medium">
              <Download size={16} /> Export Excel
            </button>
          </div>
        </div>

        {/* Toolbar */}
        <div className="bg-white p-4 rounded-t-xl border border-gray-200 border-b-0 flex flex-col gap-4">
          <div className="flex justify-between items-center gap-4">
            <div className="relative flex-1 max-w-lg">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input 
                type="text" 
                placeholder="Search by HBP Code (e.g., S1200...) or Procedure Name..." 
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-sm"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <div className="flex items-center gap-2 text-sm text-gray-500">
               <span className="bg-blue-50 text-blue-700 px-2 py-1 rounded font-mono font-bold">{filteredData.length}</span>
               <span>Records Found</span>
            </div>
          </div>

          {/* Specialty Tabs */}
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {SPECIALTIES.map(spec => (
              <button
                key={spec}
                onClick={() => setActiveTab(spec)}
                className={`
                  px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all border
                  ${activeTab === spec 
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-200' 
                    : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'}
                `}
              >
                {spec}
              </button>
            ))}
          </div>
        </div>

        {/* Table Container */}
        <div className="bg-white border border-gray-200 rounded-b-xl shadow-sm flex-1 overflow-hidden flex flex-col">
          <div className="overflow-y-auto flex-1">
            <table className="w-full text-left border-collapse">
              <thead className="bg-gray-50/80 sticky top-0 z-10 backdrop-blur-sm">
                <tr className="text-xs uppercase text-gray-500 font-semibold tracking-wider border-b border-gray-200">
                  <th className="p-4 w-32">HBP Code</th>
                  <th className="p-4">Package Details</th>
                  <th className="p-4 text-right">Govt Rate</th>
                  <th className="p-4 text-right">Difference</th>
                  <th className="p-4 w-24 text-center">Status</th>
                  <th className="p-4 w-10"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                <AnimatePresence>
                  {isSyncing && (
                    <motion.tr
                      initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                    >
                      <td colSpan="6" className="p-4 text-center text-sm text-gray-400 py-12">
                        <RefreshCw className="animate-spin mx-auto mb-2 text-indigo-500" size={24} />
                        Fetching updates from National Health Authority...
                      </td>
                    </motion.tr>
                  )}
                  
                  {!isSyncing && filteredData.map((pkg, idx) => (
                    <motion.tr 
                      key={pkg.code}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      onClick={() => setSelectedPkg(pkg)}
                      className={`
                        group cursor-pointer hover:bg-indigo-50/30 transition-colors
                        ${selectedPkg?.code === pkg.code ? 'bg-indigo-50 border-l-4 border-l-indigo-500' : 'border-l-4 border-l-transparent'}
                      `}
                    >
                      <td className="p-4">
                        <span className="font-mono font-bold text-indigo-700 bg-indigo-50 px-2 py-1 rounded text-sm">
                          {pkg.code}
                        </span>
                      </td>
                      <td className="p-4">
                        <p className="font-semibold text-gray-800 text-sm">{pkg.name}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs text-gray-500">{pkg.specialty}</span>
                          {pkg.preAuth && (
                            <span className="flex items-center gap-1 text-[10px] font-bold text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded border border-amber-100">
                              <ShieldAlert size={10} /> PRE-AUTH
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="p-4 text-right font-mono text-sm font-medium text-gray-700">
                        {pkg.govtRate.toLocaleString('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 })}
                      </td>
                      <td className="p-4">
                         <RateGap govt={pkg.govtRate} hosp={pkg.hospitalRate} />
                      </td>
                      <td className="p-4 text-center">
                        <span className={`
                          inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium
                          ${pkg.status === 'Active' ? 'bg-emerald-100 text-emerald-800' : 'bg-gray-100 text-gray-800'}
                        `}>
                          {pkg.status}
                        </span>
                      </td>
                      <td className="p-4">
                        <ChevronRight size={16} className="text-gray-300 group-hover:text-indigo-600 transition-colors" />
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* --- RIGHT DRAWER: PACKAGE DETAILS --- */}
      <AnimatePresence>
        {selectedPkg && (
          <motion.div 
            initial={{ x: '100%', opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '100%', opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="w-[400px] bg-white border-l border-gray-200 shadow-2xl flex flex-col h-screen fixed right-0 top-0 z-50"
          >
            {/* Drawer Header */}
            <div className="p-6 border-b border-gray-100 bg-gray-50 flex justify-between items-start">
              <div>
                <span className="font-mono text-xs text-indigo-600 font-bold bg-indigo-100 px-2 py-0.5 rounded">
                  {selectedPkg.code}
                </span>
                <h2 className="text-lg font-bold text-gray-900 mt-2 leading-tight">{selectedPkg.name}</h2>
              </div>
              <button onClick={() => setSelectedPkg(null)} className="p-1 hover:bg-gray-200 rounded text-gray-500">
                <X size={20} />
              </button>
            </div>

            {/* Drawer Content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              
              {/* Financial Card */}
              <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Rate Breakdown</h3>
                <div className="flex justify-between items-end mb-2">
                  <span className="text-sm text-gray-600">Govt Reimbursement</span>
                  <span className="font-mono font-bold text-gray-900">₹{selectedPkg.govtRate.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-end mb-2">
                  <span className="text-sm text-gray-600">Hospital Rack Rate</span>
                  <span className="font-mono text-gray-500 line-through text-xs">₹{selectedPkg.hospitalRate.toLocaleString()}</span>
                </div>
                <div className="border-t border-dashed border-gray-200 my-2 pt-2 flex justify-between items-center">
                   <span className="text-xs font-semibold text-gray-500">Net Variance</span>
                   <span className={`font-mono font-bold text-sm ${selectedPkg.govtRate < selectedPkg.hospitalRate ? 'text-red-600' : 'text-emerald-600'}`}>
                     {selectedPkg.govtRate < selectedPkg.hospitalRate ? '-' : '+' } 
                     ₹{Math.abs(selectedPkg.govtRate - selectedPkg.hospitalRate).toLocaleString()}
                   </span>
                </div>
              </div>

              {/* Description */}
              <div>
                <h3 className="text-sm font-bold text-gray-900 mb-2 flex items-center gap-2">
                  <BookOpen size={16} className="text-indigo-500" /> Clinical Description
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed bg-gray-50 p-3 rounded-lg">
                  {selectedPkg.description}
                </p>
              </div>

              {/* Required Documents */}
              <div>
                <h3 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <FileText size={16} className="text-indigo-500" /> Mandatory Documents
                </h3>
                <ul className="space-y-2">
                  {selectedPkg.docs.map((doc, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-gray-700 p-2 border border-gray-100 rounded bg-white">
                      <CheckCircle2 size={14} className="text-emerald-500" /> {doc}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Compliance Warning */}
              {selectedPkg.preAuth && (
                 <div className="bg-amber-50 border border-amber-100 rounded-lg p-3 flex gap-3">
                   <AlertCircle className="text-amber-600 flex-shrink-0" size={20} />
                   <div>
                     <p className="text-xs font-bold text-amber-800">Pre-Authorization Mandatory</p>
                     <p className="text-[10px] text-amber-700 mt-1">
                       Approval must be obtained via TMS 2.0 portal before admission. Failure to do so will result in claim rejection.
                     </p>
                   </div>
                 </div>
              )}

            </div>

            {/* Drawer Footer */}
            <div className="p-4 border-t border-gray-200 bg-gray-50 flex gap-2">
               <button className="flex-1 py-2 bg-white border border-gray-300 rounded text-sm font-medium text-gray-700 hover:bg-gray-100">
                 Copy Code
               </button>
               <button className="flex-1 py-2 bg-indigo-600 text-white rounded text-sm font-medium hover:bg-indigo-700">
                 Initiate Pre-Auth
               </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default PackageMaster;