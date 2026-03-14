import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FlaskConical, ClipboardList, CheckCircle, Search, 
  ArrowUpRight, Clock, AlertCircle, FileText, 
  ChevronRight, Download, Filter, Share2, 
  Signature, Plus, Beaker, FileCheck
} from 'lucide-react';

// --- Mock Data ---
const TEST_CATALOG = [
  { id: 't1', category: 'Hematology', name: 'Complete Blood Count (CBC)' },
  { id: 't2', category: 'Biochemistry', name: 'Lipid Profile' },
  { id: 't3', category: 'Biochemistry', name: 'Liver Function Test (LFT)' },
  { id: 't4', category: 'Cardiology', name: 'Troponin I' },
  { id: 't5', category: 'Endocrinology', name: 'HbA1c' }
];

const LAB_RESULTS = [
  {
    id: 'LAB-9901',
    patient: 'Emily Chen',
    testName: 'Lipid Profile',
    requestedDate: 'Mar 11, 2026',
    status: 'Ready for Review',
    severity: 'High',
    data: [
      { parameter: 'Total Cholesterol', result: '245', unit: 'mg/dL', range: '<200', flag: 'High' },
      { parameter: 'HDL', result: '35', unit: 'mg/dL', range: '>40', flag: 'Low' },
      { parameter: 'LDL', result: '178', unit: 'mg/dL', range: '<100', flag: 'High' }
    ]
  },
  {
    id: 'LAB-9842',
    patient: 'John Doe',
    testName: 'Troponin I',
    requestedDate: 'Mar 12, 2026',
    status: 'Pending',
    severity: 'Critical',
    data: []
  },
  {
    id: 'LAB-9750',
    patient: 'Michael Brown',
    testName: 'Complete Blood Count',
    requestedDate: 'Mar 08, 2026',
    status: 'Approved',
    severity: 'Normal',
    data: [
      { parameter: 'Hemoglobin', result: '14.2', unit: 'g/dL', range: '13.5-17.5', flag: 'Normal' },
      { parameter: 'WBC Count', result: '7.5', unit: '10^3/µL', range: '4.5-11.0', flag: 'Normal' }
    ]
  }
];

// --- Sub-Components ---

const LabResultCard = ({ result, onApprove }) => {
  const getStatusColor = (status) => {
    switch(status) {
      case 'Approved': return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'Ready for Review': return 'bg-indigo-50 text-indigo-700 border-indigo-200';
      case 'Pending': return 'bg-amber-50 text-amber-700 border-amber-200';
      default: return 'bg-slate-100 text-slate-600';
    }
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden hover:border-indigo-300 transition-all group">
      <div className="p-5">
        <div className="flex justify-between items-start mb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className={`w-2 h-2 rounded-full ${result.severity === 'High' || result.severity === 'Critical' ? 'bg-rose-500' : 'bg-emerald-500'}`}></span>
              <h3 className="font-bold text-slate-900">{result.testName}</h3>
            </div>
            <p className="text-xs text-slate-500 font-medium">Req ID: {result.id} • {result.patient}</p>
          </div>
          <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase border ${getStatusColor(result.status)}`}>
            {result.status}
          </span>
        </div>

        {result.status === 'Pending' ? (
          <div className="py-8 text-center bg-slate-50 rounded-xl border border-dashed border-slate-200">
            <Clock className="mx-auto text-slate-300 mb-2" size={24}/>
            <p className="text-xs text-slate-500 font-medium">Processing in Central Lab...</p>
          </div>
        ) : (
          <div className="space-y-2 mb-4">
            {result.data.map((row, idx) => (
              <div key={idx} className="flex justify-between items-center text-sm p-2 rounded-lg bg-slate-50/50 border border-transparent group-hover:border-slate-100 transition-colors">
                <span className="text-slate-600 font-medium">{row.parameter}</span>
                <div className="text-right">
                  <span className={`font-bold ${row.flag !== 'Normal' ? 'text-rose-600' : 'text-slate-900'}`}>{row.result}</span>
                  <span className="text-[10px] text-slate-400 ml-1">{row.unit}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="flex items-center gap-2 pt-4 border-t border-slate-100">
          {result.status === 'Ready for Review' && (
            <button 
              onClick={() => onApprove(result.id)}
              className="flex-1 py-2 bg-indigo-600 text-white rounded-lg text-xs font-bold hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2"
            >
              <Signature size={14} /> Approve & Sign
            </button>
          )}
          <button className="p-2 bg-white border border-slate-200 text-slate-600 rounded-lg hover:bg-slate-50">
            <Download size={14} />
          </button>
          <button className="p-2 bg-white border border-slate-200 text-slate-600 rounded-lg hover:bg-slate-50">
            <Share2 size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};

// --- Main Page Component ---

const LabManager = () => {
  const [activeTab, setActiveTab] = useState('All Results');
  const [requestedTests, setRequestedTests] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  const handleAddRequest = (test) => {
    if (!requestedTests.includes(test)) {
      setRequestedTests([...requestedTests, test]);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Diagnostics Manager</h1>
          <p className="text-slate-500 text-sm mt-1">Request lab investigations and review clinical reports.</p>
        </div>
        <div className="flex gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input 
              type="text" 
              placeholder="Search results..." 
              className="pl-9 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-500/20 shadow-sm"
            />
          </div>
        </div>
      </div>

      <div className="flex flex-col xl:flex-row gap-8">
        
        {/* LEFT: Request Builder */}
        <div className="w-full xl:w-80 shrink-0 space-y-6">
          
          {/* Test Catalog */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-4 border-b border-slate-100 bg-slate-50/50">
              <h2 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                <Beaker size={16} className="text-indigo-500" /> Test Catalog
              </h2>
            </div>
            <div className="p-2 h-[400px] overflow-y-auto">
              {TEST_CATALOG.map(test => (
                <button 
                  key={test.id}
                  onClick={() => handleAddRequest(test.name)}
                  className="w-full text-left p-3 rounded-xl hover:bg-slate-50 group transition-all"
                >
                  <p className="text-xs font-bold text-indigo-600 uppercase tracking-tighter text-[9px]">{test.category}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-semibold text-slate-700">{test.name}</span>
                    <Plus size={14} className="text-slate-300 group-hover:text-indigo-500" />
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Current Request Queue */}
          <div className="bg-indigo-900 rounded-2xl shadow-lg p-5 text-white">
            <h3 className="font-bold mb-4 flex items-center gap-2">
              <ClipboardList size={18} className="text-indigo-300" /> Order Queue
            </h3>
            
            <div className="space-y-3 min-h-[100px]">
              {requestedTests.map((name, i) => (
                <div key={i} className="flex justify-between items-center bg-indigo-800/50 p-2.5 rounded-lg border border-indigo-700/50">
                  <span className="text-xs font-medium">{name}</span>
                  <button onClick={() => setRequestedTests(requestedTests.filter(t => t !== name))}>
                    <AlertCircle size={14} className="text-indigo-400 hover:text-rose-400" />
                  </button>
                </div>
              ))}
              {requestedTests.length === 0 && (
                <p className="text-xs text-indigo-300/60 italic text-center py-4">No tests selected</p>
              )}
            </div>

            <button 
              disabled={requestedTests.length === 0}
              className="w-full mt-6 py-3 bg-emerald-500 text-white rounded-xl text-sm font-bold hover:bg-emerald-600 transition-colors shadow-lg shadow-emerald-900/20 disabled:opacity-50 flex items-center justify-center gap-2"
            >
              Submit Lab Request <ArrowUpRight size={16} />
            </button>
          </div>
        </div>

        {/* RIGHT: Results Dashboard */}
        <div className="flex-1 space-y-6">
          
          {/* Tabs */}
          <div className="flex items-center gap-6 border-b border-slate-200 px-2">
            {['All Results', 'Ready for Review', 'Pending', 'Approved'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-4 text-sm font-bold transition-all relative ${
                  activeTab === tab ? 'text-indigo-600' : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                {tab}
                {activeTab === tab && (
                  <motion.div layoutId="tab-underline" className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600" />
                )}
              </button>
            ))}
          </div>

          {/* Results Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {LAB_RESULTS
                .filter(res => activeTab === 'All Results' || res.status === activeTab)
                .map(result => (
                  <motion.div
                    key={result.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                  >
                    <LabResultCard result={result} onApprove={(id) => console.log('Approved', id)} />
                  </motion.div>
                ))}
            </AnimatePresence>
          </div>

          {/* Empty State */}
          {LAB_RESULTS.filter(res => activeTab === 'All Results' || res.status === activeTab).length === 0 && (
            <div className="py-20 text-center">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FileCheck className="text-slate-300" size={32} />
              </div>
              <h3 className="text-slate-900 font-bold">No records found</h3>
              <p className="text-slate-500 text-sm">There are no lab results matching this filter.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default LabManager;