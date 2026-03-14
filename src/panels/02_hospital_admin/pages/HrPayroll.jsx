import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, Banknote, Clock, Calendar, 
  CheckCircle2, XCircle, AlertCircle, 
  ChevronRight, Search, Download, 
  Briefcase, MoreVertical, Play
} from 'lucide-react';

// --- Mock Data ---
const ATTENDANCE_STATS = {
  present: 142,
  absent: 8,
  onLeave: 12,
  total: 162,
  shifts: [
    { name: 'Morning Shift (A)', time: '06:00 - 14:00', present: 58, total: 60, status: 'Active' },
    { name: 'Evening Shift (B)', time: '14:00 - 22:00', present: 0, total: 55, status: 'Upcoming' },
    { name: 'Night Shift (C)', time: '22:00 - 06:00', present: 0, total: 47, status: 'Upcoming' },
  ]
};

const PAYROLL_BATCHES = [
  { id: 'PY-OCT-001', dept: 'Medical Staff (Doctors)', count: 45, amount: 4500000, status: 'Pending Approval' },
  { id: 'PY-OCT-002', dept: 'Nursing Staff', count: 80, amount: 2800000, status: 'Processed' },
  { id: 'PY-OCT-003', dept: 'Admin & Support', count: 37, amount: 1200000, status: 'Draft' },
];

const LEAVE_REQUESTS = [
  { id: 1, name: 'Dr. Sarah Smith', role: 'Cardiologist', type: 'Sick Leave', days: 2, status: 'Pending' },
  { id: 2, name: 'Nurse John Doe', role: 'ICU Nurse', type: 'Casual Leave', days: 1, status: 'Pending' },
];

// --- Sub-Components ---

const StatCard = ({ icon: Icon, label, value, subtext, color, delay }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay }}
    className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-start justify-between group hover:shadow-md transition-all"
  >
    <div>
      <p className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-1">{label}</p>
      <h3 className="text-2xl font-bold text-gray-900">{value}</h3>
      <p className="text-xs text-gray-400 mt-1">{subtext}</p>
    </div>
    <div className={`p-3 rounded-lg ${color} bg-opacity-10 text-opacity-100 group-hover:scale-110 transition-transform`}>
      <Icon size={20} className={color.replace('bg-', 'text-')} />
    </div>
  </motion.div>
);

const HrPayroll = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [isProcessing, setIsProcessing] = useState(false);

  // Simulate Payroll Processing
  const handleProcess = () => {
    setIsProcessing(true);
    setTimeout(() => setIsProcessing(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50/50 p-6 font-sans text-gray-800">
      
      {/* --- HEADER --- */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Users className="text-indigo-600" /> HR & Payroll Command
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Manage staff attendance, shifts, and monthly compensations.
          </p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition shadow-sm text-sm font-medium">
            <Download size={16} /> Reports
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition shadow-lg shadow-indigo-200 text-sm font-medium">
            <Briefcase size={16} /> Add Employee
          </button>
        </div>
      </div>

      {/* --- KPI STATS --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard 
          icon={Users} label="Total Headcount" value={ATTENDANCE_STATS.total} 
          subtext="12 New this month" color="bg-blue-500" delay={0.1} 
        />
        <StatCard 
          icon={CheckCircle2} label="Present Today" value={`${Math.round((ATTENDANCE_STATS.present/ATTENDANCE_STATS.total)*100)}%`} 
          subtext={`${ATTENDANCE_STATS.present} Checked in`} color="bg-emerald-500" delay={0.2} 
        />
        <StatCard 
          icon={Banknote} label="Payroll Forecast" value="₹ 85.2L" 
          subtext="For October 2024" color="bg-indigo-500" delay={0.3} 
        />
        <StatCard 
          icon={Clock} label="Pending Leaves" value={LEAVE_REQUESTS.length} 
          subtext="Requires Approval" color="bg-amber-500" delay={0.4} 
        />
      </div>

      {/* --- MAIN CONTENT GRID --- */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* LEFT COLUMN: Attendance & Shifts */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Attendance Monitor */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6"
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-gray-800 text-lg">Live Attendance Monitor</h3>
              <span className="flex items-center gap-2 text-xs font-medium bg-green-50 text-green-700 px-3 py-1 rounded-full animate-pulse">
                <span className="w-2 h-2 rounded-full bg-green-500"></span> Live Updates
              </span>
            </div>

            {/* Attendance Bar */}
            <div className="flex items-center gap-1 mb-2">
              <div className="h-4 bg-emerald-500 rounded-l-full" style={{ width: '88%' }} title="Present"></div>
              <div className="h-4 bg-amber-400" style={{ width: '7%' }} title="On Leave"></div>
              <div className="h-4 bg-red-400 rounded-r-full" style={{ width: '5%' }} title="Absent"></div>
            </div>
            <div className="flex justify-between text-xs text-gray-500 mb-8 font-medium">
              <span className="flex items-center gap-1"><div className="w-2 h-2 bg-emerald-500 rounded-full"/> Present ({ATTENDANCE_STATS.present})</span>
              <span className="flex items-center gap-1"><div className="w-2 h-2 bg-amber-400 rounded-full"/> On Leave ({ATTENDANCE_STATS.onLeave})</span>
              <span className="flex items-center gap-1"><div className="w-2 h-2 bg-red-400 rounded-full"/> Absent ({ATTENDANCE_STATS.absent})</span>
            </div>

            {/* Shift List */}
            <div className="space-y-4">
              {ATTENDANCE_STATS.shifts.map((shift, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100">
                  <div className="flex items-center gap-4">
                    <div className={`p-2 rounded-lg ${shift.status === 'Active' ? 'bg-blue-100 text-blue-600' : 'bg-gray-200 text-gray-500'}`}>
                      <Clock size={20} />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900 text-sm">{shift.name}</p>
                      <p className="text-xs text-gray-500 font-mono">{shift.time}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gray-800">{shift.present} / {shift.total}</p>
                    <p className={`text-xs font-medium ${shift.status === 'Active' ? 'text-emerald-600' : 'text-gray-400'}`}>
                      {shift.status === 'Active' ? 'Checking In...' : shift.status}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Payroll Batches */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
          >
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
              <div>
                <h3 className="font-bold text-gray-800 text-lg">Payroll Batches</h3>
                <p className="text-xs text-gray-500">Cycle: Oct 2024</p>
              </div>
              <button className="text-sm text-indigo-600 font-medium hover:underline">View All History</button>
            </div>
            
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-gray-500 font-medium border-b border-gray-100">
                <tr>
                  <th className="p-4 pl-6">Department</th>
                  <th className="p-4">Staff Count</th>
                  <th className="p-4">Total Amount</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right pr-6">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {PAYROLL_BATCHES.map((batch) => (
                  <tr key={batch.id} className="group hover:bg-gray-50 transition-colors">
                    <td className="p-4 pl-6 font-medium text-gray-900">{batch.dept}</td>
                    <td className="p-4 text-gray-500">{batch.count}</td>
                    <td className="p-4 font-mono font-bold text-gray-700">₹ {(batch.amount/100000).toFixed(2)}L</td>
                    <td className="p-4">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        batch.status === 'Pending Approval' ? 'bg-amber-100 text-amber-700' : 
                        batch.status === 'Processed' ? 'bg-emerald-100 text-emerald-700' : 
                        'bg-gray-100 text-gray-600'
                      }`}>
                        {batch.status}
                      </span>
                    </td>
                    <td className="p-4 text-right pr-6">
                      <button className="p-2 hover:bg-white rounded-full transition-colors text-gray-400 hover:text-indigo-600">
                        <MoreVertical size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </div>

        {/* RIGHT COLUMN: Actions & Alerts */}
        <div className="space-y-8">
          
          {/* Action Center */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-indigo-900 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden"
          >
             {/* Decorative blob */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500 rounded-full blur-3xl opacity-20 -mr-10 -mt-10"></div>
            
            <div className="relative z-10">
              <h3 className="text-lg font-bold mb-2">Payroll Action Required</h3>
              <p className="text-indigo-200 text-sm mb-6 leading-relaxed">
                The payroll batch for <strong>Medical Staff</strong> is pending final approval. Ensure attendance logs are verified before disbursing.
              </p>
              
              <button 
                onClick={handleProcess}
                disabled={isProcessing}
                className="w-full py-3 bg-white text-indigo-900 rounded-lg font-bold text-sm hover:bg-indigo-50 transition-all flex items-center justify-center gap-2"
              >
                {isProcessing ? (
                   <>Processing <div className="w-4 h-4 border-2 border-indigo-900 border-t-transparent rounded-full animate-spin"></div></>
                ) : (
                   <> <Play size={16} fill="currentColor" /> Approve & Disburse </>
                )}
              </button>
            </div>
          </motion.div>

          {/* Leave Requests */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6"
          >
            <h3 className="font-bold text-gray-800 text-lg mb-4">Leave Requests</h3>
            <div className="space-y-4">
              {LEAVE_REQUESTS.map((req) => (
                <div key={req.id} className="flex items-start gap-3 p-3 rounded-lg border border-gray-100 hover:border-indigo-100 hover:bg-indigo-50/30 transition-colors">
                  <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-sm font-bold text-gray-600">
                    {req.name.charAt(0)}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-gray-900">{req.name}</p>
                    <p className="text-xs text-gray-500">{req.role} • <span className="text-indigo-600">{req.type}</span></p>
                  </div>
                  <div className="flex gap-1">
                    <button className="p-1.5 bg-emerald-100 text-emerald-600 rounded hover:bg-emerald-200">
                      <CheckCircle2 size={16} />
                    </button>
                    <button className="p-1.5 bg-red-100 text-red-600 rounded hover:bg-red-200">
                      <XCircle size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-4 text-center text-xs text-gray-500 hover:text-indigo-600 font-medium">
              View All 12 Requests
            </button>
          </motion.div>

        </div>

      </div>
    </div>
  );
};

export default HrPayroll;