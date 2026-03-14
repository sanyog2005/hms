import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Activity, 
  Search, 
  Filter, 
  Download, 
  AlertCircle, 
  CheckCircle2, 
  Info, 
  Server, 
  X, 
  ChevronRight,
  Copy,
  RefreshCw
} from 'lucide-react';

// --- Mock Data Generator ---
const generateLog = (id) => {
  const sources = ['PM-JAY', 'ABDM', 'LAB_MACHINE', 'PAYMENT_GATEWAY', 'NIC_SYNC', 'HIS_CORE'];
  const types = ['success', 'error', 'warning', 'info'];
  const messages = {
    'PM-JAY': ['Auth Token Generated', 'Beneficiary Fetch Success', 'Claim Status Pending'],
    'ABDM': ['Health ID Linked', 'Consent Request Sent', 'Token Expired'],
    'LAB_MACHINE': ['HL7 Message Received', 'Result Push Success', 'Connection Interrupted'],
    'PAYMENT_GATEWAY': ['Txn Success', 'Timeout Error', 'Refund Processed'],
    'NIC_SYNC': ['Daily Report Uploaded', 'Census Data Synced', 'Checksum Mismatch'],
    'HIS_CORE': ['Backup Started', 'User Login', 'Cache Cleared']
  };

  const source = sources[Math.floor(Math.random() * sources.length)];
  const type = types[Math.floor(Math.random() * types.length)];
  // Bias towards success
  const actualType = Math.random() > 0.7 ? type : 'success'; 
  const messageList = messages[source];
  const message = messageList[Math.floor(Math.random() * messageList.length)];

  return {
    id: id,
    timestamp: new Date().toISOString(),
    source,
    type: actualType,
    message,
    details: {
      traceId: `trc_${Math.random().toString(36).substr(2, 9)}`,
      responseTime: `${Math.floor(Math.random() * 200)}ms`,
      payload: { status: actualType, code: actualType === 'error' ? 500 : 200 }
    }
  };
};

const LogBadge = ({ type }) => {
  const styles = {
    success: "bg-emerald-100 text-emerald-700 border-emerald-200",
    error: "bg-red-100 text-red-700 border-red-200",
    warning: "bg-amber-100 text-amber-700 border-amber-200",
    info: "bg-blue-100 text-blue-700 border-blue-200",
  };
  
  const icons = {
    success: <CheckCircle2 size={14} />,
    error: <AlertCircle size={14} />,
    warning: <Activity size={14} />,
    info: <Info size={14} />,
  };

  return (
    <span className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${styles[type]}`}>
      {icons[type]}
      {type.toUpperCase()}
    </span>
  );
};

const ApiLogs = () => {
  const [logs, setLogs] = useState([]);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [selectedLog, setSelectedLog] = useState(null);
  const [isPaused, setIsPaused] = useState(false);
  const scrollRef = useRef(null);

  // Simulate Live Incoming Logs
  useEffect(() => {
    const interval = setInterval(() => {
      if (!isPaused) {
        setLogs(prev => [generateLog(Date.now()), ...prev].slice(0, 100)); // Keep last 100
      }
    }, 2500);
    return () => clearInterval(interval);
  }, [isPaused]);

  const filteredLogs = logs.filter(log => {
    const matchesFilter = filter === 'all' || log.type === filter;
    const matchesSearch = log.source.toLowerCase().includes(search.toLowerCase()) || 
                          log.message.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const stats = {
    total: logs.length,
    errors: logs.filter(l => l.type === 'error').length,
    success: logs.filter(l => l.type === 'success').length
  };

  return (
    <div className="flex h-screen bg-gray-50 text-gray-800 p-1 gap-6 font-sans">
      
      {/* --- LEFT PANEL: LOG FEED --- */}
      <div className="flex-1 flex flex-col bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
        
        {/* Header */}
        <div className="p-5 border-b border-gray-100 flex justify-between items-center bg-white z-10">
          <div>
            <h1 className="text-xl font-bold flex items-center gap-2 text-gray-900">
              <Server className="text-indigo-600" size={24} />
              API & NIC Sync Stream
            </h1>
            <p className="text-xs text-gray-400 mt-1 flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${isPaused ? 'bg-gray-400' : 'bg-emerald-400'}`}></span>
                <span className={`relative inline-flex rounded-full h-2 w-2 ${isPaused ? 'bg-gray-500' : 'bg-emerald-500'}`}></span>
              </span>
              {isPaused ? 'Stream Paused' : 'Live Connection Active'}
            </p>
          </div>
          
          <div className="flex gap-3">
             <button 
              onClick={() => setIsPaused(!isPaused)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-500"
              title={isPaused ? "Resume" : "Pause"}
            >
              <RefreshCw size={20} className={!isPaused ? "animate-spin-slow" : ""} />
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-lg text-sm font-medium hover:bg-gray-800 transition-all shadow-lg shadow-gray-200">
              <Download size={16} /> Export Logs
            </button>
          </div>
        </div>

        {/* Toolbar (Search & Stats) */}
        <div className="px-5 py-3 bg-gray-50/50 border-b border-gray-100 flex items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search by Source or Message..." 
              className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          
          <div className="flex gap-2">
            {['all', 'error', 'success'].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium capitalize transition-all ${
                  filter === f 
                  ? 'bg-indigo-100 text-indigo-700 shadow-sm' 
                  : 'text-gray-500 hover:bg-gray-100'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Log List */}
        <div className="flex-1 overflow-y-auto p-2 space-y-1 bg-gray-50/30" ref={scrollRef}>
          <AnimatePresence initial={false}>
            {filteredLogs.map((log) => (
              <motion.div
                key={log.id}
                layout
                initial={{ opacity: 0, x: -20, height: 0 }}
                animate={{ opacity: 1, x: 0, height: 'auto' }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedLog(log)}
                className={`
                  group cursor-pointer rounded-lg border border-transparent p-3 flex items-center justify-between
                  hover:bg-white hover:shadow-md hover:border-gray-100 transition-all duration-200
                  ${selectedLog?.id === log.id ? 'bg-white shadow-md border-indigo-100 ring-1 ring-indigo-500/20' : ''}
                `}
              >
                <div className="flex items-center gap-4">
                  <span className="font-mono text-xs text-gray-400 w-20">
                    {log.timestamp.split('T')[1].split('.')[0]}
                  </span>
                  
                  <div className={`w-1.5 h-8 rounded-full ${
                    log.type === 'error' ? 'bg-red-500' : 
                    log.type === 'warning' ? 'bg-amber-500' : 'bg-emerald-500'
                  }`} />

                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-bold text-gray-700 tracking-wide">{log.source}</span>
                      {log.type === 'error' && <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />}
                    </div>
                    <p className={`text-sm font-medium ${log.type === 'error' ? 'text-red-600' : 'text-gray-600'}`}>
                      {log.message}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <LogBadge type={log.type} />
                  <ChevronRight size={16} className="text-gray-300 group-hover:text-indigo-500 transition-colors" />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          {filteredLogs.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center text-gray-400 opacity-50">
              <Filter size={48} className="mb-2" />
              <p>No logs found matching criteria</p>
            </div>
          )}
        </div>

        {/* Footer Stats */}
        <div className="bg-white border-t border-gray-100 p-3 flex justify-between text-xs text-gray-500 font-mono">
          <span>Buffer: {logs.length}/100</span>
          <div className="flex gap-4">
            <span className="text-emerald-600">Success: {stats.success}</span>
            <span className="text-red-600">Errors: {stats.errors}</span>
          </div>
        </div>
      </div>

      {/* --- RIGHT PANEL: DETAILS INSPECTOR --- */}
      <AnimatePresence>
        {selectedLog && (
          <motion.div 
            initial={{ opacity: 0, x: 20, width: 0 }}
            animate={{ opacity: 1, x: 0, width: '400px' }}
            exit={{ opacity: 0, x: 20, width: 0 }}
            className="bg-gray-900 rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-gray-800"
          >
            {/* Inspector Header */}
            <div className="p-5 border-b border-gray-800 flex justify-between items-start">
              <div>
                <h2 className="text-white font-semibold text-lg">Transaction Details</h2>
                <p className="text-gray-400 text-xs font-mono mt-1">{selectedLog.id}</p>
              </div>
              <button 
                onClick={() => setSelectedLog(null)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Inspector Body */}
            <div className="flex-1 p-5 overflow-y-auto text-sm font-mono space-y-6">
              
              {/* Meta Data Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-800/50 p-3 rounded border border-gray-700">
                  <p className="text-gray-500 text-xs mb-1">Source</p>
                  <p className="text-indigo-400 font-bold">{selectedLog.source}</p>
                </div>
                <div className="bg-gray-800/50 p-3 rounded border border-gray-700">
                  <p className="text-gray-500 text-xs mb-1">Status</p>
                  <span className={`
                    ${selectedLog.type === 'error' ? 'text-red-400' : 'text-emerald-400'} 
                    font-bold uppercase
                  `}>
                    {selectedLog.type}
                  </span>
                </div>
              </div>

              {/* Stack Trace / JSON Payload */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <p className="text-gray-500 text-xs uppercase tracking-wider">Payload Data</p>
                  <button className="text-xs text-gray-400 hover:text-white flex items-center gap-1">
                    <Copy size={12} /> Copy
                  </button>
                </div>
                <div className="bg-black p-4 rounded-lg border border-gray-800 overflow-x-auto">
                  <pre className="text-green-400 text-xs leading-relaxed">
                    {JSON.stringify(
                      {
                        ...selectedLog, 
                        details: {
                          ...selectedLog.details,
                          notes: "Mock data generated for UI demo"
                        }
                      }, 
                      null, 
                      2
                    )}
                  </pre>
                </div>
              </div>

              {/* Action Buttons */}
              {selectedLog.type === 'error' && (
                <div className="pt-4 border-t border-gray-800">
                   <button className="w-full py-2 bg-red-600/20 text-red-400 border border-red-900/50 hover:bg-red-600 hover:text-white rounded transition-all text-sm font-medium">
                     Retry Transaction
                   </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default ApiLogs;