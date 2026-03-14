import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Shield, Users, Plus, Search, Save, 
  Settings, DollarSign, Calendar, Activity,
  Lock, CheckCircle2, AlertCircle, Trash2, Edit
} from 'lucide-react';

// --- Mock Data ---
const ROLES = [
  { id: 'super_admin', name: 'Super Administrator', users: 3, type: 'System', color: 'bg-purple-500' },
  { id: 'hospital_admin', name: 'Hospital Admin', users: 12, type: 'Management', color: 'bg-indigo-500' },
  { id: 'senior_doctor', name: 'Senior Physician', users: 45, type: 'Medical', color: 'bg-emerald-500' },
  { id: 'nurse', name: 'Nursing Staff', users: 128, type: 'Medical', color: 'bg-blue-500' },
  { id: 'front_desk', name: 'Front Desk / Reception', users: 24, type: 'Operations', color: 'bg-amber-500' },
];

const MODULES = [
  {
    id: 'mod_patients',
    name: 'Patient Records',
    icon: Users,
    description: 'Access to patient profiles, medical history, and demographics.',
    features: ['View Profiles', 'Create New Patient', 'Edit Records', 'Delete Records']
  },
  {
    id: 'mod_appointments',
    name: 'Appointments',
    icon: Calendar,
    description: 'Manage doctor schedules, bookings, and cancellations.',
    features: ['View Schedule', 'Book Appointment', 'Edit Appointment', 'Cancel Appointment']
  },
  {
    id: 'mod_billing',
    name: 'Billing & Finance',
    icon: DollarSign,
    description: 'Invoicing, payment processing, and financial reporting.',
    features: ['View Invoices', 'Create Invoice', 'Process Payments', 'Issue Refunds']
  },
  {
    id: 'mod_clinical',
    name: 'Clinical Operations',
    icon: Activity,
    description: 'Prescriptions, lab results, and ward management.',
    features: ['View Lab Results', 'Write Prescriptions', 'Manage Beds', 'Discharge Patients']
  },
  {
    id: 'mod_system',
    name: 'System Settings',
    icon: Settings,
    description: 'Core hospital configurations and user management.',
    features: ['View Settings', 'Manage Users', 'Edit Hospital Profile', 'Access Audit Logs']
  }
];

// --- Sub-Components ---

// Custom Toggle Switch
const Toggle = ({ enabled, onChange, disabled = false }) => (
  <button
    type="button"
    onClick={onChange}
    disabled={disabled}
    className={`relative inline-flex h-5 w-9 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
      disabled ? 'opacity-50 cursor-not-allowed' : ''
    } ${enabled ? 'bg-indigo-500' : 'bg-slate-200'}`}
  >
    <span
      className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
        enabled ? 'translate-x-4' : 'translate-x-0'
      }`}
    />
  </button>
);

// Permission Module Card
const PermissionModule = ({ module, roleId }) => {
  // Simulating state for this specific module based on role
  // In a real app, this would be derived from a master permissions object
  const isSuperAdmin = roleId === 'super_admin';
  const [moduleAccess, setModuleAccess] = useState(isSuperAdmin || roleId === 'hospital_admin');
  
  // Create a localized state for the sub-features
  const [featureAccess, setFeatureAccess] = useState(
    module.features.reduce((acc, feat) => ({ ...acc, [feat]: isSuperAdmin }), {})
  );

  const toggleFeature = (feat) => {
    if (!moduleAccess) return;
    setFeatureAccess(prev => ({ ...prev, [feat]: !prev[feat] }));
  };

  const toggleModule = () => {
    const newVal = !moduleAccess;
    setModuleAccess(newVal);
    // If turning off module, disable all features. If turning on, enable "View" by default
    if (!newVal) {
      setFeatureAccess(module.features.reduce((acc, feat) => ({ ...acc, [feat]: false }), {}));
    } else {
      setFeatureAccess(prev => ({ ...prev, [module.features[0]]: true }));
    }
  };

  return (
    <div className={`border rounded-xl mb-4 transition-colors ${moduleAccess ? 'border-indigo-100 bg-white shadow-sm' : 'border-slate-100 bg-slate-50'}`}>
      
      {/* Module Header (Master Toggle) */}
      <div className="p-4 flex items-center justify-between border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-lg ${moduleAccess ? 'bg-indigo-50 text-indigo-600' : 'bg-slate-100 text-slate-400'}`}>
            <module.icon size={20} />
          </div>
          <div>
            <h4 className={`font-semibold text-sm ${moduleAccess ? 'text-slate-900' : 'text-slate-500'}`}>{module.name}</h4>
            <p className="text-xs text-slate-400">{module.description}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs font-medium text-slate-500 uppercase tracking-wide">Module Access</span>
          <Toggle enabled={moduleAccess} onChange={toggleModule} disabled={isSuperAdmin} />
        </div>
      </div>

      {/* Feature Level Access */}
      <div className={`p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 ${!moduleAccess ? 'opacity-50 pointer-events-none' : ''}`}>
        {module.features.map((feat, idx) => (
          <div key={idx} className="flex items-center justify-between bg-slate-50 border border-slate-100 p-3 rounded-lg">
            <span className="text-sm font-medium text-slate-700">{feat}</span>
            <input 
              type="checkbox" 
              className="w-4 h-4 text-indigo-600 border-slate-300 rounded focus:ring-indigo-500 cursor-pointer"
              checked={featureAccess[feat] || false}
              onChange={() => toggleFeature(feat)}
              disabled={isSuperAdmin}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

// --- Main Component ---

const RoleManagement = () => {
  const [activeRole, setActiveRole] = useState(ROLES[1]); // Default to Hospital Admin
  const [searchQuery, setSearchQuery] = useState('');

  const filteredRoles = ROLES.filter(r => r.name.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Roles & Permissions</h1>
          <p className="text-slate-500 text-sm mt-1">Manage system access, define roles, and configure security protocols.</p>
        </div>
        <button className="px-4 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-medium hover:bg-indigo-700 transition-colors shadow-md shadow-indigo-200 flex items-center gap-2">
          <Plus size={18} /> Create New Role
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        
        {/* LEFT SIDEBAR - ROLES LIST */}
        <div className="w-full lg:w-80 flex-shrink-0 flex flex-col gap-4">
          
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search roles..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all text-sm shadow-sm" 
            />
          </div>

          {/* Role List */}
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm flex-1">
            <div className="px-4 py-3 border-b border-slate-100 bg-slate-50 flex justify-between items-center">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Available Roles</span>
              <span className="bg-indigo-100 text-indigo-700 py-0.5 px-2 rounded-full text-[10px] font-bold">{ROLES.length}</span>
            </div>
            <div className="max-h-[600px] overflow-y-auto custom-scrollbar">
              {filteredRoles.map(role => (
                <button
                  key={role.id}
                  onClick={() => setActiveRole(role)}
                  className={`w-full text-left p-4 border-b border-slate-50 transition-colors flex items-start gap-3 last:border-0 ${
                    activeRole.id === role.id ? 'bg-indigo-50/50 border-l-4 border-l-indigo-500' : 'hover:bg-slate-50 border-l-4 border-l-transparent'
                  }`}
                >
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-white shrink-0 mt-0.5 ${role.color}`}>
                    <Shield size={16} />
                  </div>
                  <div>
                    <h3 className={`font-semibold text-sm ${activeRole.id === role.id ? 'text-indigo-700' : 'text-slate-800'}`}>{role.name}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-slate-500 flex items-center gap-1"><Users size={12}/> {role.users} Users</span>
                      <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                      <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-slate-100 text-slate-600 font-medium">{role.type}</span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT MAIN PANEL - PERMISSION MATRIX */}
        <div className="flex-1 bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col min-h-[600px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeRole.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col h-full"
            >
              
              {/* Active Role Header */}
              <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h2 className="text-xl font-bold text-slate-900">{activeRole.name}</h2>
                    {activeRole.id === 'super_admin' && (
                      <span className="flex items-center gap-1 text-[10px] font-bold px-2 py-1 bg-purple-100 text-purple-700 rounded-md uppercase tracking-wide">
                        <Lock size={10} /> System Locked
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-slate-500">Configure module access and feature-level permissions for this role.</p>
                </div>
                <div className="flex gap-2">
                  <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors tooltip" title="Edit Role Details">
                    <Edit size={18} />
                  </button>
                  <button className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors tooltip" title="Delete Role" disabled={activeRole.id === 'super_admin'}>
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>

              {/* Warning for Super Admin */}
              {activeRole.id === 'super_admin' && (
                <div className="mx-6 mt-6 p-4 bg-purple-50 border border-purple-100 rounded-xl flex items-start gap-3">
                  <AlertCircle className="text-purple-600 shrink-0 mt-0.5" size={18} />
                  <div>
                    <h4 className="text-sm font-bold text-purple-900">System Role</h4>
                    <p className="text-sm text-purple-700 mt-1">The Super Administrator role has unrestricted access to all modules and features. These permissions cannot be modified.</p>
                  </div>
                </div>
              )}

              {/* Permissions List */}
              <div className="p-6 flex-1 overflow-y-auto">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Access Control Matrix</h3>
                  <button className="text-sm font-medium text-indigo-600 hover:text-indigo-800">Expand All</button>
                </div>
                
                <div className="space-y-4">
                  {MODULES.map((module) => (
                    <PermissionModule key={`${activeRole.id}-${module.id}`} module={module} roleId={activeRole.id} />
                  ))}
                </div>
              </div>

              {/* Action Footer */}
              <div className="p-6 border-t border-slate-100 bg-slate-50 rounded-b-2xl flex justify-between items-center">
                <p className="text-xs text-slate-500 flex items-center gap-1">
                  <CheckCircle2 size={14} className="text-emerald-500" /> Auto-saved last changes just now
                </p>
                <div className="flex gap-3">
                  <button className="px-5 py-2.5 bg-white border border-slate-200 text-slate-600 rounded-xl text-sm font-medium hover:bg-slate-100 transition-colors">
                    Discard
                  </button>
                  <button 
                    disabled={activeRole.id === 'super_admin'}
                    className={`px-5 py-2.5 rounded-xl text-sm font-medium flex items-center gap-2 shadow-sm transition-colors ${
                      activeRole.id === 'super_admin' ? 'bg-slate-300 text-slate-500 cursor-not-allowed' : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-indigo-200'
                    }`}
                  >
                    <Save size={18} /> Update Permissions
                  </button>
                </div>
              </div>

            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
};

export default RoleManagement;