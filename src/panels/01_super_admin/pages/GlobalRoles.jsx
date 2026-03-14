import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Shield, Lock, Users, Plus, 
  Settings, Check, X, ChevronRight,
  FileText, Activity, DollarSign,
  Search, AlertCircle, Save
} from 'lucide-react';

// --- Mock Data ---
const MODULES = [
  { id: 'records', name: 'Patient Records', icon: FileText },
  { id: 'clinical', name: 'Clinical Notes', icon: Activity },
  { id: 'billing', name: 'Billing & Finance', icon: DollarSign },
  { id: 'admin', name: 'User Management', icon: Users },
];

const INITIAL_ROLES = [
  { 
    id: 1, 
    title: 'Medical Director', 
    type: 'admin', 
    users: 2, 
    description: 'Full system access with override capabilities.',
    permissions: { records: true, clinical: true, billing: true, admin: true }
  },
  { 
    id: 2, 
    title: 'Senior Doctor', 
    type: 'clinical', 
    users: 14, 
    description: 'Can manage patient care plans and discharge summaries.',
    permissions: { records: true, clinical: true, billing: false, admin: false }
  },
  { 
    id: 3, 
    title: 'Nurse Practitioner', 
    type: 'clinical', 
    users: 45, 
    description: 'Vitals monitoring and medication administration.',
    permissions: { records: true, clinical: true, billing: false, admin: false }
  },
  { 
    id: 4, 
    title: 'Front Desk', 
    type: 'support', 
    users: 8, 
    description: 'Appointment scheduling and basic registration.',
    permissions: { records: true, clinical: false, billing: true, admin: false }
  },
  { 
    id: 5, 
    title: 'Pharmacist', 
    type: 'support', 
    users: 5, 
    description: 'Inventory management and prescription dispensing.',
    permissions: { records: true, clinical: false, billing: true, admin: false }
  },
];

const RoleBadge = ({ type }) => {
  const styles = {
    admin: "bg-purple-100 text-purple-700 border-purple-200",
    clinical: "bg-blue-100 text-blue-700 border-blue-200",
    support: "bg-emerald-100 text-emerald-700 border-emerald-200",
  };
  return (
    <span className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider border ${styles[type]}`}>
      {type}
    </span>
  );
};

const GlobalRoles = () => {
  const [roles, setRoles] = useState(INITIAL_ROLES);
  const [selectedRole, setSelectedRole] = useState(null);
  const [search, setSearch] = useState('');

  // Handle toggling a permission inside the drawer
  const togglePermission = (moduleId) => {
    if (!selectedRole) return;
    
    setSelectedRole(prev => ({
      ...prev,
      permissions: {
        ...prev.permissions,
        [moduleId]: !prev.permissions[moduleId]
      }
    }));
  };

  const handleSave = () => {
    setRoles(prev => prev.map(r => r.id === selectedRole.id ? selectedRole : r));
    setSelectedRole(null);
  };

  const filteredRoles = roles.filter(r => r.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="min-h-screen bg-gray-50/50 p-6 font-sans text-gray-800">
      
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Shield className="text-indigo-600" fill="currentColor" fillOpacity={0.2} />
            Global Roles & Permissions
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Manage access levels and security protocols across the hospital network.
          </p>
        </div>
        <div className="flex gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text"
              placeholder="Search roles..."
              className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition shadow-lg shadow-gray-200 text-sm font-medium">
            <Plus size={16} /> Create Role
          </button>
        </div>
      </div>

      {/* Roles Grid */}
      <motion.div 
        layout
        className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
      >
        <AnimatePresence>
          {filteredRoles.map((role) => (
            <motion.div
              key={role.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 hover:shadow-md hover:border-indigo-100 transition-all group cursor-pointer relative overflow-hidden"
              onClick={() => setSelectedRole(role)}
            >
              {/* Decorative Background Gradient */}
              <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br opacity-5 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110 
                ${role.type === 'admin' ? 'from-purple-500 to-indigo-500' : 
                  role.type === 'clinical' ? 'from-blue-500 to-cyan-500' : 'from-emerald-500 to-teal-500'}`} 
              />

              <div className="flex justify-between items-start mb-4 relative z-10">
                <div className={`p-3 rounded-lg ${
                    role.type === 'admin' ? 'bg-purple-50 text-purple-600' : 
                    role.type === 'clinical' ? 'bg-blue-50 text-blue-600' : 'bg-emerald-50 text-emerald-600'
                  }`}>
                  <Shield size={24} />
                </div>
                <RoleBadge type={role.type} />
              </div>

              <h3 className="text-lg font-bold text-gray-900 mb-1 group-hover:text-indigo-600 transition-colors">
                {role.title}
              </h3>
              <p className="text-sm text-gray-500 mb-4 h-10 line-clamp-2 leading-relaxed">
                {role.description}
              </p>

              <div className="flex items-center justify-between pt-4 border-t border-gray-50 mt-2">
                <div className="flex items-center gap-2 text-xs font-medium text-gray-500 bg-gray-50 px-2 py-1 rounded-md">
                  <Users size={14} />
                  {role.users} Active Users
                </div>
                
                <span className="text-xs font-bold text-indigo-600 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity -translate-x-2 group-hover:translate-x-0">
                  Configure <ChevronRight size={14} />
                </span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Configuration Drawer (Slide Over) */}
      <AnimatePresence>
        {selectedRole && (
          <>
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedRole(null)}
              className="fixed inset-0 bg-black z-40"
            />
            
            {/* Drawer Panel */}
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 h-full w-full max-w-lg bg-white shadow-2xl z-50 flex flex-col"
            >
              {/* Drawer Header */}
              <div className="p-6 border-b border-gray-100 bg-gray-50/50 flex justify-between items-center">
                <div>
                  <h2 className="text-xl font-bold text-gray-900">{selectedRole.title}</h2>
                  <p className="text-sm text-gray-500">Modify access permissions</p>
                </div>
                <button 
                  onClick={() => setSelectedRole(null)}
                  className="p-2 hover:bg-gray-200 rounded-full transition-colors text-gray-500"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Drawer Content */}
              <div className="flex-1 overflow-y-auto p-6">
                
                {/* General Info Card */}
                <div className="bg-blue-50/50 p-4 rounded-xl border border-blue-100 mb-6 flex gap-4">
                  <div className="bg-white p-2 rounded-lg shadow-sm h-fit text-blue-600">
                    <Users size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-blue-900 text-sm">Role Scope</h4>
                    <p className="text-xs text-blue-700 mt-1 leading-relaxed">
                      This role is currently assigned to <span className="font-bold">{selectedRole.users} users</span>. 
                      Changes made here will propagate immediately across the system.
                    </p>
                  </div>
                </div>

                <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <Lock size={16} className="text-gray-400" /> Module Access Control
                </h3>

                {/* Permissions List */}
                <div className="space-y-3">
                  {MODULES.map((module) => {
                    const isEnabled = selectedRole.permissions[module.id];
                    return (
                      <motion.div 
                        key={module.id}
                        layout
                        onClick={() => togglePermission(module.id)}
                        className={`
                          relative p-4 rounded-xl border-2 cursor-pointer transition-all duration-200
                          flex items-center justify-between
                          ${isEnabled 
                            ? 'bg-white border-indigo-600 shadow-md shadow-indigo-100' 
                            : 'bg-gray-50 border-gray-100 opacity-70 grayscale-[0.5] hover:opacity-100'}
                        `}
                      >
                        <div className="flex items-center gap-4">
                          <div className={`p-2 rounded-lg ${isEnabled ? 'bg-indigo-100 text-indigo-600' : 'bg-gray-200 text-gray-500'}`}>
                            <module.icon size={20} />
                          </div>
                          <div>
                            <p className={`font-bold text-sm ${isEnabled ? 'text-gray-900' : 'text-gray-500'}`}>
                              {module.name}
                            </p>
                            <p className="text-xs text-gray-400">
                              {isEnabled ? 'Full Access Granted' : 'Access Restricted'}
                            </p>
                          </div>
                        </div>

                        {/* Custom Toggle Switch */}
                        <div className={`w-12 h-6 rounded-full p-1 transition-colors duration-200 ${isEnabled ? 'bg-indigo-600' : 'bg-gray-300'}`}>
                          <motion.div 
                            layout
                            className="bg-white w-4 h-4 rounded-full shadow-sm"
                            animate={{ x: isEnabled ? 24 : 0 }}
                          />
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                <div className="mt-8 p-4 bg-red-50 rounded-xl border border-red-100">
                  <h4 className="font-bold text-red-800 text-sm flex items-center gap-2">
                    <AlertCircle size={16} /> Danger Zone
                  </h4>
                  <p className="text-xs text-red-600 mt-2 mb-3">
                    Deleting this role will revoke access for all {selectedRole.users} assigned users.
                  </p>
                  <button className="w-full py-2 bg-white border border-red-200 text-red-600 font-medium rounded-lg text-sm hover:bg-red-50 transition">
                    Delete Role
                  </button>
                </div>

              </div>

              {/* Drawer Footer */}
              <div className="p-4 border-t border-gray-100 bg-white flex justify-end gap-3">
                <button 
                  onClick={() => setSelectedRole(null)}
                  className="px-6 py-2 text-gray-600 font-medium text-sm hover:bg-gray-100 rounded-lg transition"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleSave}
                  className="px-6 py-2 bg-indigo-600 text-white font-medium text-sm rounded-lg hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition flex items-center gap-2"
                >
                  <Save size={16} /> Save Changes
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
};

export default GlobalRoles;