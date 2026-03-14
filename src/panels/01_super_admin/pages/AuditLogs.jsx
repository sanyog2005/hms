import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, Filter, Download, Calendar, Eye, 
  ShieldAlert, ShieldCheck, User, Activity, 
  FileText, Database, X, ChevronLeft, ChevronRight,
  ArrowRight
} from 'lucide-react';

// --- Mock Data Generator ---
const ROLES = ['Doctor', 'Nurse', 'Admin', 'Pharmacist'];
const MODULES = ['IPD', 'OPD', 'Pharmacy', 'Billing', 'Lab', 'Admin'];
const ACTIONS = ['CREATE', 'UPDATE', 'DELETE', 'LOGIN', 'ACCESS'];

const generateMockAudits = (count) => {
  return Array.from({ length: count }, (_, i) => {
    const action = ACTIONS[Math.floor(Math.random() * ACTIONS.length)];
    const module = MODULES[Math.floor(Math.random() * MODULES.length)];
    
    return {
      id: `LOG-${1000 + i}`,
      timestamp: new Date(Date.now() - Math.floor(Math.random() * 1000000000)).toISOString(),
      user: {
        name: ['Dr. Sharma', 'Nurse Priya', 'Admin System', 'Ph. Rahul', 'Dr. Mehta'][Math.floor(Math.random() * 5)],
        role: ROLES[Math.floor(Math.random() * ROLES.length)],
        avatarColor: ['bg-blue-500', 'bg-emerald-500', 'bg-purple-500', 'bg-amber-500'][Math.floor(Math.random() * 4)]
      },
      action,
      module,
      description: `Performed ${action.toLowerCase()} operation on ${module} record`,
      ip: `192.168.1.${Math.floor(Math.random() * 255)}`,
      severity: action === 'DELETE' ? 'high' : action === 'UPDATE' ? 'medium' : 'low',
      changes: {
        field: 'Patient Vitals',
        before: 'BP: 120/80',
        after: 'BP: 140/90'
      }
    };
  }).sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
};

// --- Sub-Components ---

const ActionBadge = ({ action }) => {
  const styles = {
    CREATE: "bg-emerald-100 text-emerald-700 border-emerald-200",
    UPDATE: "bg-blue-100 text-blue-700 border-blue-200",
    DELETE: "bg-red-100 text-red-700 border-red-200",
    LOGIN: "bg-gray-100 text-gray-700 border-gray-200",
    ACCESS: "bg-purple-100 text-purple-700 border-purple-200",
  };

  return (
    <span className={`px-2 py-1 rounded text-[10px] font-bold border tracking-wider ${styles[action] || styles.ACCESS}`}>
      {action}
    </span>
  );
};

// --- Main Component ---

const AuditLogs = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedLog, setSelectedLog] = useState(null);
  
  // Filters
  const [searchTerm, setSearchTerm] = useState('');
  const [moduleFilter, setModuleFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  useEffect(() => {
    // Simulate API fetch
    setTimeout(() => {
      setData(generateMockAudits(50));
      setLoading(false);
    }, 800);
  }, []);

  // Filter Logic
  const filteredData = useMemo(() => {
    return data.filter(item => {
      const matchesSearch = 
        item.user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.ip.includes(searchTerm);
      const matchesModule = moduleFilter === 'All' || item.module === moduleFilter;
      return matchesSearch && matchesModule;
    });
  }, [data, searchTerm, moduleFilter]);

  // Pagination Logic
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const currentData = filteredData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="min-h-screen bg-gray-50/50 p-6 font-sans text-gray-800">
      
      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
            <ShieldCheck className="text-indigo-600" size={28} />
            System Audit Trail
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Monitor, track, and analyze system activities for compliance and security.
          </p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition shadow-sm text-sm font-medium">
            <Calendar size={16} /> Date Range
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition shadow-md shadow-indigo-200 text-sm font-medium">
            <Download size={16} /> Export Report
          </button>
        </div>
      </div>

      {/* CONTROLS TOOLBAR */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-6 flex flex-wrap gap-4 items-center justify-between">
        <div className="flex items-center gap-4 flex-1 min-w-[300px]">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search by User, IP, or Activity..." 
              className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="flex items-center gap-2">
            <Filter size={18} className="text-gray-400" />
            <select 
              className="bg-gray-50 border border-gray-200 text-gray-700 text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block p-2 outline-none"
              value={moduleFilter}
              onChange={(e) => setModuleFilter(e.target.value)}
            >
              <option value="All">All Modules</option>
              {MODULES.map(m => <option key={m} value={m}>{m}</option>)}
            </select>
          </div>
        </div>
      </div>

      {/* TABLE SECTION */}
      <div className="bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/50 border-b border-gray-100 text-xs uppercase tracking-wider text-gray-500 font-semibold">
                <th className="p-4">Timestamp</th>
                <th className="p-4">User Identity</th>
                <th className="p-4">Action</th>
                <th className="p-4">Module</th>
                <th className="p-4">IP Address</th>
                <th className="p-4 text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              <AnimatePresence mode='wait'>
                {loading ? (
                  // Skeleton Loader
                  [...Array(5)].map((_, i) => (
                    <tr key={i} className="animate-pulse">
                      <td colSpan="6" className="p-4">
                        <div className="h-4 bg-gray-100 rounded w-full"></div>
                      </td>
                    </tr>
                  ))
                ) : (
                  currentData.map((log, index) => (
                    <motion.tr 
                      key={log.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="hover:bg-indigo-50/30 transition-colors group cursor-default"
                    >
                      <td className="p-4">
                        <div className="flex flex-col">
                          <span className="text-sm font-medium text-gray-900">
                            {new Date(log.timestamp).toLocaleDateString()}
                          </span>
                          <span className="text-xs text-gray-400 font-mono">
                            {new Date(log.timestamp).toLocaleTimeString()}
                          </span>
                        </div>
                      </td>
                      
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-full ${log.user.avatarColor} text-white flex items-center justify-center text-xs font-bold shadow-sm`}>
                            {log.user.name.charAt(0)}
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-900">{log.user.name}</p>
                            <p className="text-xs text-gray-500">{log.user.role}</p>
                          </div>
                        </div>
                      </td>

                      <td className="p-4">
                         <div className="flex flex-col items-start gap-1">
                           <ActionBadge action={log.action} />
                           <span className="text-xs text-gray-500 truncate max-w-[150px]">{log.description}</span>
                         </div>
                      </td>

                      <td className="p-4">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                          {log.module}
                        </span>
                      </td>

                      <td className="p-4">
                        <span className="font-mono text-xs text-gray-500 bg-gray-50 px-2 py-1 rounded border border-gray-100">
                          {log.ip}
                        </span>
                      </td>

                      <td className="p-4 text-right">
                        <button 
                          onClick={() => setSelectedLog(log)}
                          className="text-gray-400 hover:text-indigo-600 transition-colors p-2 hover:bg-indigo-50 rounded-full"
                        >
                          <Eye size={18} />
                        </button>
                      </td>
                    </motion.tr>
                  ))
                )}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
        
        {/* Pagination Footer */}
        <div className="p-4 border-t border-gray-100 flex items-center justify-between bg-gray-50/30">
          <span className="text-sm text-gray-500">
            Showing <span className="font-medium text-gray-900">{(currentPage - 1) * itemsPerPage + 1}</span> to <span className="font-medium text-gray-900">{Math.min(currentPage * itemsPerPage, filteredData.length)}</span> of <span className="font-medium text-gray-900">{filteredData.length}</span> results
          </span>
          <div className="flex gap-2">
            <button 
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="p-2 border rounded hover:bg-white disabled:opacity-50 transition"
            >
              <ChevronLeft size={16} />
            </button>
            <button 
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="p-2 border rounded hover:bg-white disabled:opacity-50 transition"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* DETAILS DRAWER / SLIDE-OVER */}
      <AnimatePresence>
        {selectedLog && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 0.5 }} 
              exit={{ opacity: 0 }}
              onClick={() => setSelectedLog(null)}
              className="fixed inset-0 bg-black z-40"
            />
            <motion.div 
              initial={{ x: '100%' }} 
              animate={{ x: 0 }} 
              exit={{ x: '100%' }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl z-50 border-l border-gray-200 flex flex-col"
            >
              <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                <div>
                  <h2 className="text-lg font-bold text-gray-900">Audit Detail</h2>
                  <p className="text-xs text-gray-500 font-mono">{selectedLog.id}</p>
                </div>
                <button onClick={() => setSelectedLog(null)} className="p-2 hover:bg-gray-200 rounded-full transition">
                  <X size={20} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                
                {/* User Info Card */}
                <div className="flex items-center gap-4 p-4 bg-indigo-50 rounded-xl border border-indigo-100">
                  <div className={`w-12 h-12 rounded-full ${selectedLog.user.avatarColor} text-white flex items-center justify-center text-lg font-bold`}>
                    {selectedLog.user.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">{selectedLog.user.name}</h3>
                    <p className="text-sm text-indigo-600 font-medium">{selectedLog.user.role}</p>
                  </div>
                </div>

                {/* Metadata Grid */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 border rounded-lg">
                    <p className="text-xs text-gray-500 mb-1 flex items-center gap-1"><Activity size={12}/> Severity</p>
                    <span className={`inline-block px-2 py-1 rounded text-xs font-bold capitalize 
                      ${selectedLog.severity === 'high' ? 'bg-red-100 text-red-600' : 'bg-gray-100 text-gray-600'}`}>
                      {selectedLog.severity}
                    </span>
                  </div>
                  <div className="p-3 border rounded-lg">
                     <p className="text-xs text-gray-500 mb-1 flex items-center gap-1"><Database size={12}/> Module</p>
                     <p className="font-medium text-sm">{selectedLog.module}</p>
                  </div>
                  <div className="p-3 border rounded-lg col-span-2">
                     <p className="text-xs text-gray-500 mb-1 flex items-center gap-1"><FileText size={12}/> Full Description</p>
                     <p className="font-medium text-sm text-gray-800">{selectedLog.description}</p>
                  </div>
                </div>

                {/* Diff View (Before/After) */}
                {selectedLog.action === 'UPDATE' && (
                  <div>
                    <h4 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
                      Change Log <span className="text-xs font-normal text-gray-500">(Field: {selectedLog.changes.field})</span>
                    </h4>
                    <div className="grid grid-cols-2 gap-0 border rounded-lg overflow-hidden">
                      <div className="bg-red-50 p-3 border-r border-red-100">
                        <p className="text-xs text-red-500 font-bold mb-1 uppercase">Before</p>
                        <p className="text-sm text-gray-700 font-mono">{selectedLog.changes.before}</p>
                      </div>
                      <div className="bg-emerald-50 p-3">
                        <p className="text-xs text-emerald-600 font-bold mb-1 uppercase">After</p>
                        <p className="text-sm text-gray-700 font-mono">{selectedLog.changes.after}</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Technical Data */}
                <div className="pt-4 border-t border-gray-100">
                   <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Technical Metadata</h4>
                   <div className="bg-black text-green-400 p-3 rounded-lg font-mono text-xs overflow-x-auto">
                     <p>{`{`}</p>
                     <p className="pl-4">{`"ip": "${selectedLog.ip}",`}</p>
                     <p className="pl-4">{`"userAgent": "Mozilla/5.0...",`}</p>
                     <p className="pl-4">{`"session_id": "sess_${Math.random().toString(36).substr(2, 9)}"`}</p>
                     <p>{`}`}</p>
                   </div>
                </div>

              </div>
              
              <div className="p-4 border-t border-gray-100 bg-gray-50">
                <button className="w-full py-2.5 bg-white border border-gray-300 rounded-lg text-sm font-semibold text-gray-700 hover:bg-gray-100 transition shadow-sm">
                  Flag Suspicious Activity
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AuditLogs;