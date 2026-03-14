import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  UserPlus, Search, Filter, MoreVertical, 
  Mail, Phone, Edit, Shield, Building,
  CheckCircle2, XCircle, UserX, UserCheck
} from 'lucide-react';

// --- Mock Data ---
const INITIAL_STAFF = [
  { id: 1, name: 'Dr. Sarah Jenkins', email: 's.jenkins@hospital.com', phone: '+1 (555) 123-4567', role: 'Senior Physician', department: 'Cardiology', status: 'Active', initials: 'SJ', color: 'bg-blue-500' },
  { id: 2, name: 'Michael Chen', email: 'm.chen@hospital.com', phone: '+1 (555) 234-5678', role: 'Head Nurse', department: 'Emergency (ER)', status: 'Active', initials: 'MC', color: 'bg-emerald-500' },
  { id: 3, name: 'Dr. Emily Carter', email: 'e.carter@hospital.com', phone: '+1 (555) 345-6789', role: 'Surgeon', department: 'General Surgery', status: 'On Leave', initials: 'EC', color: 'bg-amber-500' },
  { id: 4, name: 'James Wilson', email: 'j.wilson@hospital.com', phone: '+1 (555) 456-7890', role: 'Hospital Admin', department: 'Management', status: 'Active', initials: 'JW', color: 'bg-indigo-500' },
  { id: 5, name: 'Alicia Keys', email: 'a.keys@hospital.com', phone: '+1 (555) 567-8901', role: 'Receptionist', department: 'Front Desk', status: 'Inactive', initials: 'AK', color: 'bg-slate-400' },
  { id: 6, name: 'Dr. Robert Fox', email: 'r.fox@hospital.com', phone: '+1 (555) 678-9012', role: 'Pediatrician', department: 'Pediatrics', status: 'Active', initials: 'RF', color: 'bg-purple-500' },
];

const DEPARTMENTS = ['All Departments', 'Cardiology', 'Emergency (ER)', 'General Surgery', 'Management', 'Front Desk', 'Pediatrics'];
const ROLES = ['All Roles', 'Senior Physician', 'Head Nurse', 'Surgeon', 'Hospital Admin', 'Receptionist', 'Pediatrician'];

// --- Main Component ---

const StaffManagement = () => {
  const [staff, setStaff] = useState(INITIAL_STAFF);
  const [searchQuery, setSearchQuery] = useState('');
  const [deptFilter, setDeptFilter] = useState('All Departments');
  const [roleFilter, setRoleFilter] = useState('All Roles');
  const [statusFilter, setStatusFilter] = useState('All Status');

  // Filter Logic
  const filteredStaff = useMemo(() => {
    return staff.filter(person => {
      const matchesSearch = person.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            person.email.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesDept = deptFilter === 'All Departments' || person.department === deptFilter;
      const matchesRole = roleFilter === 'All Roles' || person.role === roleFilter;
      const matchesStatus = statusFilter === 'All Status' || person.status === statusFilter;
      
      return matchesSearch && matchesDept && matchesRole && matchesStatus;
    });
  }, [searchQuery, deptFilter, roleFilter, statusFilter, staff]);

  // Toggle Status Handler
  const toggleStatus = (id) => {
    setStaff(staff.map(p => {
      if (p.id === id) {
        const newStatus = p.status === 'Active' ? 'Inactive' : 'Active';
        // Optionally change color to gray if inactive
        const newColor = newStatus === 'Inactive' ? 'bg-slate-400' : INITIAL_STAFF.find(init => init.id === id).color;
        return { ...p, status: newStatus, color: newColor };
      }
      return p;
    }));
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Staff Management</h1>
          <p className="text-slate-500 text-sm mt-1">Directory, role assignments, and department allocation.</p>
        </div>
        <button className="px-5 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-medium hover:bg-indigo-700 transition-colors shadow-md shadow-indigo-200 flex items-center gap-2">
          <UserPlus size={18} /> Add New Staff
        </button>
      </div>

      {/* FILTERS & SEARCH TOOLBAR */}
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 mb-6 flex flex-col xl:flex-row gap-4 justify-between items-center">
        
        {/* Search */}
        <div className="relative w-full xl:w-96 shrink-0">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text"
            placeholder="Search by name or email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all text-sm"
          />
        </div>
        
        {/* Dropdown Filters */}
        <div className="flex flex-wrap items-center gap-3 w-full xl:w-auto">
          <div className="flex items-center gap-2 px-3 py-2 bg-slate-50 rounded-xl border border-slate-200 flex-1 xl:flex-none">
            <Building size={16} className="text-slate-400 shrink-0" />
            <select 
              className="bg-transparent text-sm font-medium text-slate-700 outline-none cursor-pointer w-full appearance-none"
              value={deptFilter} onChange={(e) => setDeptFilter(e.target.value)}
            >
              {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>

          <div className="flex items-center gap-2 px-3 py-2 bg-slate-50 rounded-xl border border-slate-200 flex-1 xl:flex-none">
            <Shield size={16} className="text-slate-400 shrink-0" />
            <select 
              className="bg-transparent text-sm font-medium text-slate-700 outline-none cursor-pointer w-full appearance-none"
              value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)}
            >
              {ROLES.map(r => <option key={r} value={r}>{r}</option>)}
            </select>
          </div>

          <div className="flex items-center gap-2 px-3 py-2 bg-slate-50 rounded-xl border border-slate-200 flex-1 xl:flex-none">
            <Filter size={16} className="text-slate-400 shrink-0" />
            <select 
              className="bg-transparent text-sm font-medium text-slate-700 outline-none cursor-pointer w-full appearance-none"
              value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All Status">All Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
              <option value="On Leave">On Leave</option>
            </select>
          </div>
        </div>
      </div>

      {/* DATA LIST / TABLE HYBRID */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        
        {/* Table Header (Hidden on small screens) */}
        <div className="hidden lg:grid grid-cols-12 gap-4 p-4 border-b border-slate-100 bg-slate-50 text-xs font-bold text-slate-500 uppercase tracking-wider">
          <div className="col-span-4 pl-2">Staff Member</div>
          <div className="col-span-3">Role & Department</div>
          <div className="col-span-3">Contact Info</div>
          <div className="col-span-1 text-center">Status</div>
          <div className="col-span-1 text-right pr-2">Actions</div>
        </div>

        {/* List Body */}
        <div className="divide-y divide-slate-50">
          <AnimatePresence>
            {filteredStaff.map((person) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                key={person.id}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-4 p-4 items-center transition-colors hover:bg-slate-50 ${person.status === 'Inactive' ? 'opacity-70' : ''}`}
              >
                
                {/* 1. Name & Avatar */}
                <div className="col-span-1 lg:col-span-4 flex items-center gap-4 pl-2">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0 shadow-sm ${person.color}`}>
                    {person.initials}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm">{person.name}</h3>
                    <p className="text-xs text-slate-500 mt-0.5">{person.email}</p>
                  </div>
                </div>

                {/* 2. Role & Department */}
                <div className="col-span-1 lg:col-span-3 flex flex-col justify-center">
                  <div className="flex items-center gap-1.5">
                    <Shield size={14} className="text-indigo-400" />
                    <span className="text-sm font-semibold text-slate-700">{person.role}</span>
                  </div>
                  <div className="flex items-center gap-1.5 mt-1">
                    <Building size={14} className="text-slate-400" />
                    <span className="text-xs text-slate-500">{person.department}</span>
                  </div>
                </div>

                {/* 3. Contact Info */}
                <div className="col-span-1 lg:col-span-3 flex flex-col justify-center gap-1.5">
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Phone size={14} className="text-slate-400" /> {person.phone}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-500 lg:hidden">
                     <Mail size={14} className="text-slate-400" /> {person.email}
                  </div>
                </div>

                {/* 4. Status Badge */}
                <div className="col-span-1 lg:col-span-1 flex justify-start lg:justify-center items-center">
                  <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide border
                    ${person.status === 'Active' ? 'bg-emerald-50 text-emerald-600 border-emerald-200' : 
                      person.status === 'Inactive' ? 'bg-slate-100 text-slate-500 border-slate-200' : 
                      'bg-amber-50 text-amber-600 border-amber-200'}
                  `}>
                    {person.status === 'Active' ? <CheckCircle2 size={12} /> : 
                     person.status === 'Inactive' ? <XCircle size={12} /> : 
                     <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>}
                    {person.status}
                  </span>
                </div>

                {/* 5. Actions */}
                <div className="col-span-1 lg:col-span-1 flex justify-start lg:justify-end items-center gap-2 pr-2">
                  <button 
                    onClick={() => toggleStatus(person.id)}
                    className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors tooltip relative group"
                    title={person.status === 'Active' ? "Deactivate Staff" : "Activate Staff"}
                  >
                    {person.status === 'Active' ? <UserX size={18} /> : <UserCheck size={18} />}
                  </button>
                  <button 
                    className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                    title="Edit Staff Profile"
                  >
                    <Edit size={18} />
                  </button>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>

          {filteredStaff.length === 0 && (
            <div className="text-center py-16">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search size={24} className="text-slate-400" />
              </div>
              <h3 className="text-slate-900 font-bold mb-1">No staff members found</h3>
              <p className="text-slate-500 text-sm">Try adjusting your search or filter criteria.</p>
              <button 
                onClick={() => {setSearchQuery(''); setDeptFilter('All Departments'); setRoleFilter('All Roles'); setStatusFilter('All Status');}}
                className="mt-4 text-indigo-600 text-sm font-medium hover:text-indigo-800 transition-colors"
              >
                Clear all filters
              </button>
            </div>
          )}

        </div>
      </div>

    </div>
  );
};

export default StaffManagement;