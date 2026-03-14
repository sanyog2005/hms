import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, UserPlus, Shield, Edit3, Trash2, 
  Lock, Search, Filter, MoreVertical, 
  CheckCircle2, XCircle, Key, Mail, 
  Smartphone, Fingerprint, RefreshCw 
} from 'lucide-react';

// --- Mock Data ---
const INITIAL_USERS = [
  { id: 1, name: 'Dr. Rajesh Koothrappali', email: 'rajesh@hospital.com', role: 'Doctor', dept: 'Astrophysics (JK)', status: 'Active', lastLogin: '2 mins ago', accessLevel: 'High' },
  { id: 2, name: 'Sarah Walker', email: 'sarah.admin@hospital.com', role: 'Admin', dept: 'Operations', status: 'Active', lastLogin: '1 hour ago', accessLevel: 'Critical' },
  { id: 3, name: 'John Dorian', email: 'jd@hospital.com', role: 'Nurse', dept: 'General Medicine', status: 'Inactive', lastLogin: '5 days ago', accessLevel: 'Medium' },
  { id: 4, name: 'Gregory House', email: 'house@hospital.com', role: 'Doctor', dept: 'Diagnostic Medicine', status: 'Active', lastLogin: '10 mins ago', accessLevel: 'High' },
  { id: 5, name: 'Lisa Cuddy', email: 'cuddy@hospital.com', role: 'Admin', dept: 'Dean of Medicine', status: 'Active', lastLogin: 'Just now', accessLevel: 'Critical' },
];

const ROLES = ['All', 'Doctor', 'Nurse', 'Admin', 'Pharmacist', 'Receptionist'];

// --- Sub-Components ---

const UserBadge = ({ role }) => {
  const styles = {
    Admin: "bg-purple-100 text-purple-700 border-purple-200",
    Doctor: "bg-blue-100 text-blue-700 border-blue-200",
    Nurse: "bg-cyan-100 text-cyan-700 border-cyan-200",
    Pharmacist: "bg-emerald-100 text-emerald-700 border-emerald-200",
  };
  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${styles[role] || 'bg-gray-100 text-gray-600'}`}>
      {role}
    </span>
  );
};

const UserManagement = () => {
  const [users, setUsers] = useState(INITIAL_USERS);
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [search, setSearch] = useState('');
  const [filterRole, setFilterRole] = useState('All');
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Filter Logic
  const filteredUsers = useMemo(() => {
    return users.filter(user => {
      const matchesSearch = user.name.toLowerCase().includes(search.toLowerCase()) || 
                            user.email.toLowerCase().includes(search.toLowerCase());
      const matchesRole = filterRole === 'All' || user.role === filterRole;
      return matchesSearch && matchesRole;
    });
  }, [users, search, filterRole]);

  // Bulk Selection Logic
  const toggleSelectAll = () => {
    if (selectedUsers.length === filteredUsers.length) setSelectedUsers([]);
    else setSelectedUsers(filteredUsers.map(u => u.id));
  };

  const toggleSelectUser = (id) => {
    if (selectedUsers.includes(id)) setSelectedUsers(prev => prev.filter(uid => uid !== id));
    else setSelectedUsers(prev => [...prev, id]);
  };

  return (
    <div className="min-h-screen bg-gray-50/50 p-6 font-sans text-gray-800 relative overflow-hidden">
      
      {/* --- HEADER --- */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Users className="text-indigo-600" /> Identity & Access Management
          </h1>
          <p className="text-sm text-gray-500 mt-1">Manage staff credentials, roles, and security protocols.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition shadow-sm text-sm font-medium">
            <Shield size={16} /> Audit Logs
          </button>
          <button 
            onClick={() => setIsDrawerOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition shadow-lg shadow-indigo-200 text-sm font-medium"
          >
            <UserPlus size={16} /> Add User
          </button>
        </div>
      </div>

      {/* --- STATS BAR --- */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-lg"><Users size={20}/></div>
          <div><p className="text-2xl font-bold">{users.length}</p><p className="text-xs text-gray-500">Total Users</p></div>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-lg"><CheckCircle2 size={20}/></div>
          <div><p className="text-2xl font-bold">{users.filter(u=>u.status==='Active').length}</p><p className="text-xs text-gray-500">Active Now</p></div>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="p-3 bg-purple-50 text-purple-600 rounded-lg"><Shield size={20}/></div>
          <div><p className="text-2xl font-bold">5</p><p className="text-xs text-gray-500">Admin Accounts</p></div>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="p-3 bg-amber-50 text-amber-600 rounded-lg"><Lock size={20}/></div>
          <div><p className="text-2xl font-bold">2</p><p className="text-xs text-gray-500">Locked Out</p></div>
        </div>
      </div>

      {/* --- MAIN TABLE CARD --- */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden flex flex-col min-h-[500px]">
        
        {/* Toolbar */}
        <div className="p-4 border-b border-gray-100 flex flex-col md:flex-row gap-4 justify-between items-center bg-gray-50/50">
          
          {selectedUsers.length > 0 ? (
            <div className="flex items-center gap-4 w-full bg-indigo-50 p-2 rounded-lg border border-indigo-100 animate-in fade-in slide-in-from-top-2">
              <span className="text-sm font-bold text-indigo-900 ml-2">{selectedUsers.length} selected</span>
              <div className="h-4 w-px bg-indigo-200" />
              <button className="text-xs font-medium text-red-600 hover:underline flex items-center gap-1">
                <Trash2 size={14}/> Delete
              </button>
              <button className="text-xs font-medium text-gray-600 hover:underline flex items-center gap-1">
                <Lock size={14}/> Force Logout
              </button>
              <button 
                onClick={() => setSelectedUsers([])}
                className="ml-auto text-xs text-gray-400 hover:text-gray-600 mr-2"
              >
                Cancel
              </button>
            </div>
          ) : (
            <>
              <div className="relative w-full md:w-96">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input 
                  type="text" 
                  placeholder="Search by Name or Email..." 
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-sm"
                />
              </div>

              <div className="flex gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
                {ROLES.map(role => (
                  <button
                    key={role}
                    onClick={() => setFilterRole(role)}
                    className={`
                      px-3 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap border
                      ${filterRole === role 
                        ? 'bg-gray-900 text-white border-gray-900 shadow-md' 
                        : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'}
                    `}
                  >
                    {role}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Table Content */}
        <div className="overflow-x-auto flex-1">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-gray-500 font-medium border-b border-gray-100">
              <tr>
                <th className="p-4 w-10">
                  <input 
                    type="checkbox" 
                    checked={selectedUsers.length === filteredUsers.length && filteredUsers.length > 0}
                    onChange={toggleSelectAll}
                    className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer" 
                  />
                </th>
                <th className="p-4 pl-0">User Profile</th>
                <th className="p-4">Role & Access</th>
                <th className="p-4">Status</th>
                <th className="p-4">Last Activity</th>
                <th className="p-4 text-right pr-6">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              <AnimatePresence>
                {filteredUsers.map((user) => (
                  <motion.tr 
                    key={user.id}
                    layout
                    initial={{ opacity: 0 }} 
                    animate={{ opacity: 1 }} 
                    exit={{ opacity: 0 }}
                    className={`group hover:bg-gray-50/80 transition-colors ${selectedUsers.includes(user.id) ? 'bg-indigo-50/30' : ''}`}
                  >
                    <td className="p-4">
                      <input 
                        type="checkbox" 
                        checked={selectedUsers.includes(user.id)}
                        onChange={() => toggleSelectUser(user.id)}
                        className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer" 
                      />
                    </td>
                    <td className="p-4 pl-0">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white shadow-sm ${
                           user.role === 'Admin' ? 'bg-gradient-to-br from-purple-500 to-indigo-600' :
                           user.role === 'Doctor' ? 'bg-gradient-to-br from-blue-500 to-cyan-500' :
                           'bg-gradient-to-br from-emerald-500 to-teal-500'
                        }`}>
                          {user.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-bold text-gray-900">{user.name}</p>
                          <p className="text-xs text-gray-500">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex flex-col items-start gap-1">
                        <UserBadge role={user.role} />
                        <span className="text-[10px] text-gray-400 font-medium flex items-center gap-1">
                          <Key size={10} /> Access: {user.accessLevel}
                        </span>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${
                        user.status === 'Active' 
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-100' 
                        : 'bg-gray-50 text-gray-600 border-gray-200'
                      }`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${user.status === 'Active' ? 'bg-emerald-500 animate-pulse' : 'bg-gray-400'}`} />
                        {user.status}
                      </span>
                    </td>
                    <td className="p-4 text-gray-500 font-mono text-xs">
                      {user.lastLogin}
                    </td>
                    <td className="p-4 text-right pr-6">
                      <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-1.5 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded transition" title="Reset Password">
                          <Lock size={16} />
                        </button>
                        <button className="p-1.5 text-gray-400 hover:text-emerald-600 hover:bg-emerald-50 rounded transition" title="Edit">
                          <Edit3 size={16} />
                        </button>
                        <button className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded transition" title="Delete">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </div>

      {/* --- ADD USER DRAWER (Slide Over) --- */}
      <AnimatePresence>
        {isDrawerOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 0.5 }} exit={{ opacity: 0 }}
              onClick={() => setIsDrawerOpen(false)}
              className="fixed inset-0 bg-black z-40"
            />
            <motion.div 
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl z-50 p-6 flex flex-col"
            >
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-xl font-bold text-gray-900">Add New User</h2>
                <button onClick={() => setIsDrawerOpen(false)} className="p-2 hover:bg-gray-100 rounded-full">
                  <XCircle size={24} className="text-gray-400" />
                </button>
              </div>

              <div className="space-y-6 flex-1 overflow-y-auto">
                {/* Form Fields */}
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-bold text-gray-700 block mb-1">Full Name</label>
                    <input type="text" className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all" placeholder="e.g. Jane Doe" />
                  </div>
                  <div>
                    <label className="text-sm font-bold text-gray-700 block mb-1">Email Address</label>
                    <div className="relative">
                      <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input type="email" className="w-full pl-10 p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all" placeholder="name@hospital.com" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-bold text-gray-700 block mb-1">Role</label>
                      <select className="w-full p-3 border border-gray-200 rounded-lg bg-white outline-none focus:border-indigo-500">
                        {ROLES.filter(r => r !== 'All').map(r => <option key={r}>{r}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="text-sm font-bold text-gray-700 block mb-1">Access Level</label>
                      <select className="w-full p-3 border border-gray-200 rounded-lg bg-white outline-none focus:border-indigo-500">
                         <option>Read Only</option>
                         <option>Standard</option>
                         <option>High</option>
                         <option>Critical (Admin)</option>
                      </select>
                    </div>
                  </div>
                  
                  {/* Security Options */}
                  <div className="pt-4 border-t border-gray-100">
                     <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Security Settings</p>
                     <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:border-indigo-300 transition-colors">
                        <div className="p-2 bg-indigo-50 text-indigo-600 rounded">
                           <Smartphone size={18} />
                        </div>
                        <div className="flex-1">
                           <p className="font-bold text-sm text-gray-800">Enforce 2FA</p>
                           <p className="text-xs text-gray-500">Require OTP on every login</p>
                        </div>
                        <input type="checkbox" className="w-5 h-5 text-indigo-600 rounded border-gray-300 focus:ring-indigo-500" defaultChecked />
                     </label>
                     <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:border-indigo-300 transition-colors mt-3">
                        <div className="p-2 bg-purple-50 text-purple-600 rounded">
                           <Fingerprint size={18} />
                        </div>
                        <div className="flex-1">
                           <p className="font-bold text-sm text-gray-800">Biometric Login</p>
                           <p className="text-xs text-gray-500">Allow FaceID / TouchID</p>
                        </div>
                        <input type="checkbox" className="w-5 h-5 text-indigo-600 rounded border-gray-300 focus:ring-indigo-500" />
                     </label>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-gray-100 flex gap-3">
                <button 
                  onClick={() => setIsDrawerOpen(false)}
                  className="flex-1 py-2.5 border border-gray-200 text-gray-600 font-bold rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button className="flex-1 py-2.5 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all">
                  Create Account
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
};

export default UserManagement;