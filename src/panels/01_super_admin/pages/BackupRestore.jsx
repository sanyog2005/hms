import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Database, Clock, Cloud, ShieldCheck, 
  HardDrive, RefreshCw, DownloadCloud, 
  AlertTriangle, CheckCircle2, FileJson, 
  Server, Lock, Play, RotateCcw, X 
} from 'lucide-react';

// --- Mock Data ---
const INITIAL_BACKUPS = [
  { id: 'bck_001', name: 'Daily_Full_Backup.sql', size: '2.4 GB', type: 'Full', date: '2024-10-24 02:00 AM', status: 'success', location: 'AWS S3 (Mumbai)' },
  { id: 'bck_002', name: 'Inc_Backup_04.sql', size: '450 MB', type: 'Incremental', date: '2024-10-23 02:00 AM', status: 'success', location: 'AWS S3 (Mumbai)' },
  { id: 'bck_003', name: 'Inc_Backup_03.sql', size: '442 MB', type: 'Incremental', date: '2024-10-22 02:00 AM', status: 'warning', location: 'Local Server' },
  { id: 'bck_004', name: 'Weekly_Full_Backup.sql', size: '2.3 GB', type: 'Full', date: '2024-10-21 02:00 AM', status: 'success', location: 'AWS S3 (Mumbai)' },
];

const StatCard = ({ icon: Icon, label, value, subtext, color, delay }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay }}
    className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 relative overflow-hidden group"
  >
    <div className={`absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity ${color}`}>
      <Icon size={64} />
    </div>
    <div className="flex items-center gap-3 mb-3">
      <div className={`p-2 rounded-lg ${color} bg-opacity-10 text-opacity-100`}>
        <Icon size={20} className={color.replace('bg-', 'text-')} />
      </div>
      <h3 className="font-semibold text-gray-600 text-sm">{label}</h3>
    </div>
    <p className="text-2xl font-bold text-gray-900 tracking-tight">{value}</p>
    <p className="text-xs text-gray-400 mt-1 font-medium">{subtext}</p>
  </motion.div>
);

const BackupRestore = () => {
  const [backups, setBackups] = useState(INITIAL_BACKUPS);
  const [isBackingUp, setIsBackingUp] = useState(false);
  const [progress, setProgress] = useState(0);
  const [restoreModal, setRestoreModal] = useState(null); // stores the backup object to restore

  // Simulate Backup Process
  const handleStartBackup = () => {
    setIsBackingUp(true);
    setProgress(0);
    
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsBackingUp(false);
            addNewBackup();
          }, 500);
          return 100;
        }
        return prev + Math.floor(Math.random() * 15);
      });
    }, 500);
  };

  const addNewBackup = () => {
    const newBackup = {
      id: `bck_${Math.floor(Math.random() * 9000)}`,
      name: `Manual_Backup_${new Date().toLocaleTimeString()}.sql`,
      size: '120 MB',
      type: 'Manual',
      date: 'Just now',
      status: 'success',
      location: 'AWS S3 (Mumbai)'
    };
    setBackups([newBackup, ...backups]);
  };

  return (
    <div className="min-h-screen bg-gray-50/50 p-6 font-sans text-gray-800">
      
      {/* Header */}
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Database className="text-indigo-600" />
            Backup & Disaster Recovery
          </h1>
          <p className="text-sm text-gray-500 mt-1 flex items-center gap-2">
            <ShieldCheck size={14} className="text-emerald-500" />
            System is HIPAA Compliant • AES-256 Encryption Active
          </p>
        </div>
        <button 
          onClick={handleStartBackup}
          disabled={isBackingUp}
          className={`
            flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-medium transition-all shadow-md
            ${isBackingUp 
              ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
              : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-indigo-200 hover:shadow-lg'}
          `}
        >
          {isBackingUp ? <RefreshCw className="animate-spin" size={18} /> : <Play size={18} />}
          {isBackingUp ? 'Processing...' : 'Run Manual Backup'}
        </button>
      </div>

      {/* Progress Overlay (When backing up) */}
      <AnimatePresence>
        {isBackingUp && (
          <motion.div 
            initial={{ opacity: 0, height: 0, marginBottom: 0 }}
            animate={{ opacity: 1, height: 'auto', marginBottom: 24 }}
            exit={{ opacity: 0, height: 0, marginBottom: 0 }}
            className="bg-white border border-indigo-100 rounded-xl p-6 shadow-sm overflow-hidden"
          >
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-bold text-indigo-900 flex items-center gap-2">
                <Cloud className="animate-pulse" size={16}/> Uploading to Secure Cloud Vault...
              </span>
              <span className="text-sm font-mono text-indigo-600">{progress}%</span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
              <motion.div 
                className="bg-indigo-600 h-2.5 rounded-full" 
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ type: "spring", stiffness: 50 }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard 
          icon={CheckCircle2} 
          label="System Health" 
          value="Healthy" 
          subtext="No errors in last 30 days" 
          color="bg-emerald-500" 
          delay={0.1}
        />
        <StatCard 
          icon={HardDrive} 
          label="Storage Used" 
          value="450 GB" 
          subtext="22% of 2TB Capacity" 
          color="bg-blue-500" 
          delay={0.2} 
        />
        <StatCard 
          icon={Clock} 
          label="Last Backup" 
          value="2h 15m ago" 
          subtext="Next: Today, 02:00 AM" 
          color="bg-purple-500" 
          delay={0.3} 
        />
        <StatCard 
          icon={Lock} 
          label="Encryption" 
          value="AES-256" 
          subtext="Keys Rotated: 2 days ago" 
          color="bg-amber-500" 
          delay={0.4} 
        />
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left: Backup History List */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
          <div className="p-5 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
            <h3 className="font-bold text-gray-800">Retention History</h3>
            <div className="flex gap-2 text-xs">
               <span className="px-2 py-1 bg-white border rounded text-gray-600">All</span>
               <span className="px-2 py-1 hover:bg-white border border-transparent hover:border-gray-200 rounded text-gray-500 cursor-pointer">Full</span>
               <span className="px-2 py-1 hover:bg-white border border-transparent hover:border-gray-200 rounded text-gray-500 cursor-pointer">Incremental</span>
            </div>
          </div>
          
          <div className="overflow-y-auto max-h-[500px]">
            <AnimatePresence initial={false}>
              {backups.map((backup) => (
                <motion.div 
                  key={backup.id}
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="p-4 border-b border-gray-50 hover:bg-gray-50 transition-colors group flex items-center justify-between"
                >
                  <div className="flex items-center gap-4">
                    <div className={`p-2 rounded-lg ${
                      backup.status === 'success' ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'
                    }`}>
                      {backup.type === 'Full' ? <Database size={18} /> : <FileJson size={18} />}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-medium text-sm text-gray-900">{backup.name}</p>
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-gray-100 text-gray-500 border border-gray-200 uppercase tracking-wide">
                          {backup.type}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 flex items-center gap-2 mt-0.5">
                        <span>{backup.size}</span>
                        <span>•</span>
                        <span>{backup.date}</span>
                        <span>•</span>
                        <span className="flex items-center gap-1"><Server size={10} /> {backup.location}</span>
                      </p>
                    </div>
                  </div>

                  <button 
                    onClick={() => setRestoreModal(backup)}
                    className="opacity-0 group-hover:opacity-100 transition-opacity px-3 py-1.5 text-xs font-medium text-indigo-600 hover:bg-indigo-50 rounded-md border border-transparent hover:border-indigo-100 flex items-center gap-1"
                  >
                    <RotateCcw size={12} /> Restore
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* Right: Settings & Storage Viz */}
        <div className="space-y-6">
          
          {/* Storage Breakdown */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <h3 className="font-bold text-gray-800 mb-4 text-sm">Storage Distribution</h3>
            
            <div className="space-y-4">
              {[
                { label: 'Patient Records (DB)', percent: 65, color: 'bg-indigo-500' },
                { label: 'DICOM Images (X-Ray/MRI)', percent: 25, color: 'bg-pink-500' },
                { label: 'System Logs', percent: 10, color: 'bg-gray-400' },
              ].map((item, idx) => (
                <div key={idx}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-gray-600">{item.label}</span>
                    <span className="font-medium text-gray-900">{item.percent}%</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${item.percent}%` }}
                      transition={{ duration: 1, delay: 0.5 + (idx * 0.1) }}
                      className={`h-2 rounded-full ${item.color}`} 
                    />
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-6 p-3 bg-blue-50 rounded-lg border border-blue-100 flex gap-3">
              <DownloadCloud className="text-blue-600 flex-shrink-0" size={20} />
              <div>
                <p className="text-xs font-bold text-blue-800">Auto-Archive Active</p>
                <p className="text-[10px] text-blue-600 leading-relaxed">
                  Data older than 3 years is automatically moved to S3 Glacier Deep Archive to save costs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Restore Confirmation Modal */}
      <AnimatePresence>
        {restoreModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden"
            >
              <div className="p-6 bg-red-50 border-b border-red-100 flex gap-4">
                <div className="p-3 bg-red-100 rounded-full h-fit text-red-600">
                  <AlertTriangle size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-red-900">Critical Warning</h3>
                  <p className="text-sm text-red-700 mt-1">
                    You are about to restore the database to a previous state. 
                    This will <span className="font-bold underline">overwrite</span> all data created after {restoreModal.date}.
                  </p>
                </div>
              </div>
              
              <div className="p-6 space-y-4">
                 <div className="bg-gray-50 p-3 rounded border border-gray-200 text-sm">
                    <p className="text-gray-500 text-xs">Restoring File:</p>
                    <p className="font-mono font-medium text-gray-800">{restoreModal.name}</p>
                 </div>
                 
                 <div>
                   <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase">Type "CONFIRM" to proceed</label>
                   <input type="text" className="w-full border border-gray-300 rounded-lg p-2 text-sm focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none" placeholder="CONFIRM" />
                 </div>
              </div>

              <div className="p-4 bg-gray-50 flex justify-end gap-3 border-t border-gray-100">
                <button 
                  onClick={() => setRestoreModal(null)}
                  className="px-4 py-2 text-gray-600 font-medium text-sm hover:bg-gray-200 rounded-lg transition"
                >
                  Cancel
                </button>
                <button className="px-4 py-2 bg-red-600 text-white font-medium text-sm rounded-lg hover:bg-red-700 shadow-lg shadow-red-200 transition">
                  Execute Restore
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default BackupRestore;