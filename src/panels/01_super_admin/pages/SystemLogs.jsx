import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShieldAlert, Activity, LogIn, AlertTriangle, 
  Search, Filter, Download, FileText, 
  Terminal, Server, Clock, CheckCircle2, XCircle
} from 'lucide-react';

// --- Mock Data ---
const LOGS_DATA = {
  login: [
    { id: 'L1', user: 'Dr. Sarah Jenkins', role: 'Senior Physician', ip: '192.168.1.45', location: 'Internal Network', time: '10:42 AM', status: 'Success' },
    { id: 'L2', user: 'Michael Chen', role: 'Head Nurse', ip: '10.0.0.112', location: 'ER Station 2', time: '09:15 AM', status: 'Success' },
    { id: 'L3', user: 'Unknown', role: 'System', ip: '45.22.19.10', location: 'External (US)', time: '03:14 AM', status: 'Failed' },
    { id: 'L4', user: 'Alicia Keys', role: 'Receptionist', ip: '192.168.1.105', location: 'Front Desk', time: '08:00 AM', status: 'Success' },
  ],
  activity: [
    { id: 'A1', user: 'Dr. Emily Carter', action: 'Updated Patient Record', target: 'PT-9824', module: 'Clinical', time: '11:20 AM' },
    { id: 'A2', user: 'James Wilson', action: 'Exported Financial Report', target: 'Q3_Revenue.pdf', module: 'Billing', time: '10:05 AM' },
    { id: 'A3', user: 'Michael Chen', action: 'Discharged Patient', target: 'PT-1102', module: 'ER Operations', time: '09:30 AM' },
    { id: 'A4', user: 'System Admin', action: 'Changed Role Permissions', target: 'Role: Front Desk', module: 'Settings', time: '01:00 AM' },
  ],
  security: [
    { id: 'S1', event: 'Multiple Failed Logins', severity: 'Critical', source: '45.22.19.10', details: '5 failed attempts within 2 minutes targeting Admin account.', time: '03:15 AM' },
    { id: 'S2', event: 'Unauthorized Access Attempt', severity: 'High', source: 'Dr. Robert Fox', details: 'Attempted to access Billing Module without sufficient privileges.', time: '02:45 PM (Yesterday)' },
    { id: 'S3', event: 'Unusual Download Volume', severity: 'Medium', source: 'James Wilson', details: 'Downloaded 45 patient records in 10 minutes.', time: '11:30 AM (Yesterday)' },
  ],
  errors: [
    { id: 'E1', code: 'ERR_DB_TIMEOUT', message: 'Database connection pool exhausted', module: 'Database', status: 'Unresolved', time: '11:45 AM' },
    { id: 'E2', code: 'API_502_BAD_GATEWAY', message: 'Payment gateway timeout during processing', module: 'Billing API', status: 'Resolved', time: '10:12 AM' },
    { id: 'E3', code: 'UI_RENDER_FAIL', message: 'Cannot read properties of undefined (reading "beds")', module: 'Dashboard UI', status: 'Resolved', time: '08:30 AM' },
  ]
};

const TABS = [
  { id: 'login', label: 'Login Logs', icon: LogIn },
  { id: 'activity', label: 'Activity Logs', icon: Activity },
  { id: 'security', label: 'Security Monitor', icon: ShieldAlert },
  { id: 'errors', label: 'System Errors', icon: AlertTriangle },
];

// --- Sub-Components ---

const StatCard = ({ title, value, icon: Icon, color, subtitle }) => (
  <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex items-start gap-4">
    <div className={`p-3 rounded-xl ${color} bg-opacity-10 shrink-0`}>
      <Icon size={20} className={color.replace('bg-', 'text-')} />
    </div>
    <div>
      <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider mb-1">{title}</p>
      <div className="flex items-baseline gap-2">
        <h3 className="text-2xl font-bold text-slate-900">{value}</h3>
      </div>
      <p className="text-xs text-slate-400 mt-0.5">{subtitle}</p>
    </div>
  </div>
);

const StatusBadge = ({ status }) => {
  const isGood = status === 'Success' || status === 'Resolved';
  const isBad = status === 'Failed' || status === 'Critical' || status === 'Unresolved' || status === 'High';
  
  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wide border
      ${isGood ? 'bg-emerald-50 text-emerald-600 border-emerald-200' : 
        isBad ? 'bg-red-50 text-red-600 border-red-200' : 
        'bg-amber-50 text-amber-600 border-amber-200'}
    `}>
      {isGood ? <CheckCircle2 size={12} /> : isBad ? <XCircle size={12} /> : <AlertTriangle size={12}/>}
      {status}
    </span>
  );
};

// --- Main Component ---

const SystemLogs = () => {
  const [activeTab, setActiveTab] = useState('login');
  const [searchQuery, setSearchQuery] = useState('');

  // Tab Content Renderers
  const renderLoginLogs = () => (
    <div className="divide-y divide-slate-50">
      <div className="hidden lg:grid grid-cols-12 gap-4 p-4 bg-slate-50 text-xs font-bold text-slate-500 uppercase tracking-wider">
        <div className="col-span-3">User / Role</div>
        <div className="col-span-3">IP Address / Location</div>
        <div className="col-span-3">Timestamp</div>
        <div className="col-span-3 text-right">Status</div>
      </div>
      {LOGS_DATA.login.map((log) => (
        <div key={log.id} className="grid grid-cols-1 lg:grid-cols-12 gap-4 p-4 items-center hover:bg-slate-50 transition-colors">
          <div className="col-span-3 flex flex-col">
            <span className="font-semibold text-sm text-slate-800">{log.user}</span>
            <span className="text-xs text-slate-500">{log.role}</span>
          </div>
          <div className="col-span-3 flex flex-col">
            <span className="font-mono text-sm text-slate-700">{log.ip}</span>
            <span className="text-xs text-slate-500 flex items-center gap-1"><Server size={10}/> {log.location}</span>
          </div>
          <div className="col-span-3 text-sm text-slate-600 flex items-center gap-1.5">
            <Clock size={14} className="text-slate-400"/> {log.time}
          </div>
          <div className="col-span-3 flex lg:justify-end">
            <StatusBadge status={log.status} />
          </div>
        </div>
      ))}
    </div>
  );

  const renderActivityLogs = () => (
    <div className="divide-y divide-slate-50">
      <div className="hidden lg:grid grid-cols-12 gap-4 p-4 bg-slate-50 text-xs font-bold text-slate-500 uppercase tracking-wider">
        <div className="col-span-3">User</div>
        <div className="col-span-4">Action Taken</div>
        <div className="col-span-2">Module</div>
        <div className="col-span-3 text-right">Timestamp</div>
      </div>
      {LOGS_DATA.activity.map((log) => (
        <div key={log.id} className="grid grid-cols-1 lg:grid-cols-12 gap-4 p-4 items-center hover:bg-slate-50 transition-colors">
          <div className="col-span-3 font-semibold text-sm text-slate-800">{log.user}</div>
          <div className="col-span-4 flex flex-col">
            <span className="text-sm text-slate-700">{log.action}</span>
            <span className="text-xs font-mono text-indigo-600 bg-indigo-50 px-1.5 py-0.5 rounded w-max mt-1">{log.target}</span>
          </div>
          <div className="col-span-2">
            <span className="text-xs font-medium text-slate-500 px-2 py-1 bg-slate-100 rounded-lg">{log.module}</span>
          </div>
          <div className="col-span-3 text-sm text-slate-600 flex lg:justify-end items-center gap-1.5">
            <Clock size={14} className="text-slate-400"/> {log.time}
          </div>
        </div>
      ))}
    </div>
  );

  const renderSecurityLogs = () => (
    <div className="divide-y divide-slate-50">
      <div className="hidden lg:grid grid-cols-12 gap-4 p-4 bg-slate-50 text-xs font-bold text-slate-500 uppercase tracking-wider">
        <div className="col-span-4">Security Event</div>
        <div className="col-span-3">Source / Actor</div>
        <div className="col-span-3">Timestamp</div>
        <div className="col-span-2 text-right">Severity</div>
      </div>
      {LOGS_DATA.security.map((log) => (
        <div key={log.id} className="grid grid-cols-1 lg:grid-cols-12 gap-4 p-4 items-start hover:bg-slate-50 transition-colors">
          <div className="col-span-4 flex flex-col">
            <span className="font-semibold text-sm text-slate-800 flex items-center gap-2">
              <ShieldAlert size={14} className={log.severity === 'Critical' ? 'text-red-500' : 'text-amber-500'} /> 
              {log.event}
            </span>
            <span className="text-xs text-slate-500 mt-1 pr-4">{log.details}</span>
          </div>
          <div className="col-span-3 font-mono text-sm text-slate-700 pt-0.5">{log.source}</div>
          <div className="col-span-3 text-sm text-slate-600 flex items-center gap-1.5 pt-0.5">
            <Clock size={14} className="text-slate-400"/> {log.time}
          </div>
          <div className="col-span-2 flex lg:justify-end pt-0.5">
            <StatusBadge status={log.severity} />
          </div>
        </div>
      ))}
    </div>
  );

  const renderErrorLogs = () => (
    <div className="divide-y divide-slate-50">
      <div className="hidden lg:grid grid-cols-12 gap-4 p-4 bg-slate-50 text-xs font-bold text-slate-500 uppercase tracking-wider">
        <div className="col-span-5">Error Details</div>
        <div className="col-span-2">Module</div>
        <div className="col-span-3">Timestamp</div>
        <div className="col-span-2 text-right">Status</div>
      </div>
      {LOGS_DATA.errors.map((log) => (
        <div key={log.id} className="grid grid-cols-1 lg:grid-cols-12 gap-4 p-4 items-start hover:bg-slate-50 transition-colors">
          <div className="col-span-5 flex flex-col">
            <span className="font-mono text-xs font-bold text-red-600 bg-red-50 px-2 py-1 rounded w-max mb-1 flex items-center gap-1">
              <Terminal size={12}/> {log.code}
            </span>
            <span className="text-sm text-slate-700">{log.message}</span>
          </div>
          <div className="col-span-2 pt-1">
             <span className="text-xs font-medium text-slate-500 px-2 py-1 bg-slate-100 rounded-lg">{log.module}</span>
          </div>
          <div className="col-span-3 text-sm text-slate-600 flex items-center gap-1.5 pt-1">
            <Clock size={14} className="text-slate-400"/> {log.time}
          </div>
          <div className="col-span-2 flex lg:justify-end pt-1">
            <StatusBadge status={log.status} />
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">System Logs</h1>
          <p className="text-slate-500 text-sm mt-1">Monitor system activity, security events, and technical errors.</p>
        </div>
        <button className="px-5 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl text-sm font-medium hover:bg-slate-50 transition-colors shadow-sm flex items-center gap-2">
          <Download size={18} /> Export Current View
        </button>
      </div>

      {/* QUICK STATS (Security Context) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard title="Failed Logins (24h)" value="12" subtitle="3 IPs flagged" icon={LogIn} color="bg-amber-500" />
        <StatCard title="Security Alerts" value="3" subtitle="1 Critical, 1 High" icon={ShieldAlert} color="bg-red-500" />
        <StatCard title="Active Sessions" value="248" subtitle="Across 4 modules" icon={Activity} color="bg-blue-500" />
        <StatCard title="System Errors" value="1" subtitle="Unresolved in DB" icon={Terminal} color="bg-indigo-500" />
      </div>

      {/* MAIN LOGS AREA */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col">
        
        {/* Top Controls: Tabs & Search */}
        <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center p-4 border-b border-slate-100 gap-4">
          
          {/* Tab Navigation */}
          <div className="flex bg-slate-100 p-1 rounded-xl w-full xl:w-auto overflow-x-auto custom-scrollbar">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
                    isActive ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700 hover:bg-slate-200/50'
                  }`}
                >
                  <Icon size={16} /> {tab.label}
                </button>
              );
            })}
          </div>

          {/* Search & Filter */}
          <div className="flex items-center gap-3 w-full xl:w-auto">
            <div className="relative flex-1 xl:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input 
                type="text"
                placeholder="Search IPs, Users, or IDs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all text-sm"
              />
            </div>
            <button className="p-2 border border-slate-200 rounded-lg text-slate-500 hover:bg-slate-50 transition-colors bg-white tooltip" title="Advanced Filters">
              <Filter size={18} />
            </button>
          </div>
        </div>

        {/* Dynamic Content Area */}
        <div className="flex-1 overflow-x-auto">
          <div className="min-w-[800px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.15 }}
              >
                {activeTab === 'login' && renderLoginLogs()}
                {activeTab === 'activity' && renderActivityLogs()}
                {activeTab === 'security' && renderSecurityLogs()}
                {activeTab === 'errors' && renderErrorLogs()}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Footer Pagination (Visual only) */}
        <div className="p-4 border-t border-slate-100 flex justify-between items-center bg-slate-50 rounded-b-2xl">
          <span className="text-xs text-slate-500 font-medium flex items-center gap-2">
            <FileText size={14} /> Showing 1-10 of 2,492 logs
          </span>
          <div className="flex gap-1">
            <button className="px-3 py-1 text-xs font-medium border border-slate-200 rounded text-slate-400 cursor-not-allowed bg-white">Prev</button>
            <button className="px-3 py-1 text-xs font-medium border border-slate-200 rounded bg-indigo-50 text-indigo-600 border-indigo-100">1</button>
            <button className="px-3 py-1 text-xs font-medium border border-slate-200 rounded hover:bg-slate-100 bg-white">2</button>
            <button className="px-3 py-1 text-xs font-medium border border-slate-200 rounded hover:bg-slate-100 bg-white">3</button>
            <button className="px-3 py-1 text-xs font-medium border border-slate-200 rounded hover:bg-slate-100 bg-white text-slate-700">Next</button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default SystemLogs;