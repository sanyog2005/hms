import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  UserPlus, Stethoscope, Search, Filter, 
  LayoutGrid, List, MoreVertical, Mail, 
  Calendar, Star, MapPin, Phone, 
  CheckCircle2, Clock, XCircle, Award
} from 'lucide-react';

// --- Mock Data ---
const STAFF_DATA = [
  { 
    id: 1, 
    name: 'Dr. Anjali Gupta', 
    role: 'Senior Consultant', 
    dept: 'Cardiology', 
    spec: 'Interventional Cardiology', 
    status: 'In Surgery', 
    rating: 4.9, 
    patients: 1240, 
    img: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=200',
    email: 'anjali.g@hospital.com',
    phone: '+91 98765 43210'
  },
  { 
    id: 2, 
    name: 'Dr. Rahul Mehta', 
    role: 'Resident', 
    dept: 'Neurology', 
    spec: 'Neuro-Critical Care', 
    status: 'On Duty', 
    rating: 4.5, 
    patients: 850, 
    img: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=200',
    email: 'rahul.m@hospital.com',
    phone: '+91 98765 12345'
  },
  { 
    id: 3, 
    name: 'Nurse Priya Singh', 
    role: 'Head Nurse', 
    dept: 'ICU', 
    spec: 'Critical Care', 
    status: 'On Break', 
    rating: 4.8, 
    patients: 0, 
    img: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&q=80&w=200',
    email: 'priya.s@hospital.com',
    phone: '+91 98765 67890'
  },
  { 
    id: 4, 
    name: 'Dr. Vikram Das', 
    role: 'Surgeon', 
    dept: 'Orthopedics', 
    spec: 'Joint Replacement', 
    status: 'Off Duty', 
    rating: 4.7, 
    patients: 1100, 
    img: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=200',
    email: 'vikram.d@hospital.com',
    phone: '+91 98765 98765'
  },
  { 
    id: 5, 
    name: 'Dr. Sarah Khan', 
    role: 'Consultant', 
    dept: 'Pediatrics', 
    spec: 'Neonatology', 
    status: 'On Duty', 
    rating: 4.9, 
    patients: 950, 
    img: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=200',
    email: 'sarah.k@hospital.com',
    phone: '+91 98765 54321'
  }
];

// --- Sub-Components ---

const StatusBadge = ({ status }) => {
  const styles = {
    'On Duty': 'bg-emerald-100 text-emerald-700 border-emerald-200',
    'In Surgery': 'bg-red-100 text-red-700 border-red-200 animate-pulse',
    'On Break': 'bg-amber-100 text-amber-700 border-amber-200',
    'Off Duty': 'bg-gray-100 text-gray-500 border-gray-200',
  };

  const icons = {
    'On Duty': <CheckCircle2 size={12} />,
    'In Surgery': <ActivityIcon size={12} />,
    'On Break': <Clock size={12} />,
    'Off Duty': <XCircle size={12} />,
  };

  return (
    <span className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${styles[status]}`}>
      {icons[status]}
      {status}
    </span>
  );
};

// Custom Icon for Surgery
const ActivityIcon = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
  </svg>
);

const StaffCard = ({ staff }) => (
  <motion.div 
    layout
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    exit={{ opacity: 0, scale: 0.9 }}
    whileHover={{ y: -5 }}
    className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-xl hover:border-blue-100 transition-all group relative overflow-hidden"
  >
    {/* Top Pattern */}
    <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-br from-blue-50 to-indigo-50/50 -z-0" />
    
    <div className="relative z-10 flex justify-between items-start mb-4">
      <div className="relative">
        <img src={staff.img} alt={staff.name} className="w-20 h-20 rounded-2xl object-cover border-4 border-white shadow-md" />
        <span className={`absolute -bottom-1 -right-1 w-5 h-5 border-2 border-white rounded-full ${staff.status === 'On Duty' ? 'bg-emerald-500' : staff.status === 'In Surgery' ? 'bg-red-500' : 'bg-gray-400'}`} />
      </div>
      <div className="flex gap-2">
        <button className="p-2 bg-white rounded-lg text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition shadow-sm">
          <Mail size={16} />
        </button>
        <button className="p-2 bg-white rounded-lg text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition shadow-sm">
          <Phone size={16} />
        </button>
      </div>
    </div>

    <div className="relative z-10">
      <h3 className="font-bold text-gray-900 text-lg mb-0.5">{staff.name}</h3>
      <p className="text-sm text-blue-600 font-medium mb-3">{staff.role} • {staff.dept}</p>
      
      <div className="flex items-center gap-2 mb-4">
        <StatusBadge status={staff.status} />
        <span className="text-xs text-gray-400 font-medium flex items-center gap-1">
          <Star size={12} className="text-amber-400 fill-amber-400" /> {staff.rating}
        </span>
      </div>

      <div className="space-y-2 pt-4 border-t border-gray-50">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Award size={16} className="text-gray-400" />
          <span className="truncate">{staff.spec}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <MapPin size={16} className="text-gray-400" />
          <span>Block A, Floor 3</span>
        </div>
      </div>

      <button className="w-full mt-4 py-2 bg-gray-50 text-gray-600 text-sm font-semibold rounded-lg hover:bg-blue-600 hover:text-white transition-colors">
        View Schedule
      </button>
    </div>
  </motion.div>
);

const StaffMaster = () => {
  const [viewMode, setViewMode] = useState('grid');
  const [search, setSearch] = useState('');
  const [filterDept, setFilterDept] = useState('All');

  const filteredStaff = useMemo(() => {
    return STAFF_DATA.filter(s => {
      const matchesSearch = s.name.toLowerCase().includes(search.toLowerCase()) || 
                            s.spec.toLowerCase().includes(search.toLowerCase());
      const matchesDept = filterDept === 'All' || s.dept === filterDept;
      return matchesSearch && matchesDept;
    });
  }, [search, filterDept]);

  return (
    <div className="min-h-screen bg-gray-50/50 p-6 font-sans text-gray-800">
      
      {/* --- HEADER --- */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Stethoscope className="text-blue-600" /> Medical Staff Directory
          </h1>
          <p className="text-sm text-gray-500 mt-1">Manage doctors, nurses, and support staff profiles.</p>
        </div>
        <button className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 font-medium">
          <UserPlus size={18} /> Add New Staff
        </button>
      </div>

      {/* --- TOOLBAR --- */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-6 flex flex-col md:flex-row justify-between items-center gap-4">
        
        {/* Search & Filter */}
        <div className="flex items-center gap-3 w-full md:w-auto flex-1">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search by Name, Role or ID..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
            />
          </div>
          
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
               <Filter size={16} />
            </div>
            <select 
              className="pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500/20 cursor-pointer appearance-none"
              value={filterDept}
              onChange={(e) => setFilterDept(e.target.value)}
            >
              <option value="All">All Departments</option>
              <option value="Cardiology">Cardiology</option>
              <option value="Neurology">Neurology</option>
              <option value="ICU">ICU</option>
              <option value="Orthopedics">Orthopedics</option>
              <option value="Pediatrics">Pediatrics</option>
            </select>
          </div>
        </div>

        {/* View Toggle */}
        <div className="flex bg-gray-100 p-1 rounded-lg">
          <button 
            onClick={() => setViewMode('grid')}
            className={`p-2 rounded-md transition-all ${viewMode === 'grid' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
          >
            <LayoutGrid size={18} />
          </button>
          <button 
            onClick={() => setViewMode('list')}
            className={`p-2 rounded-md transition-all ${viewMode === 'list' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
          >
            <List size={18} />
          </button>
        </div>
      </div>

      {/* --- CONTENT AREA --- */}
      <AnimatePresence mode="wait">
        {viewMode === 'grid' ? (
          <motion.div 
            key="grid"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {filteredStaff.map((staff) => (
              <StaffCard key={staff.id} staff={staff} />
            ))}
          </motion.div>
        ) : (
          <motion.div 
            key="list"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden"
          >
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-gray-50 text-gray-500 font-medium border-b border-gray-100">
                  <tr>
                    <th className="p-4 pl-6">Employee</th>
                    <th className="p-4">Department</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Contact</th>
                    <th className="p-4 text-right pr-6">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {filteredStaff.map((staff) => (
                    <tr key={staff.id} className="group hover:bg-gray-50/50 transition-colors">
                      <td className="p-4 pl-6 flex items-center gap-3">
                        <img src={staff.img} alt="" className="w-10 h-10 rounded-full object-cover" />
                        <div>
                          <p className="font-bold text-gray-900">{staff.name}</p>
                          <p className="text-xs text-gray-500">{staff.role}</p>
                        </div>
                      </td>
                      <td className="p-4">
                        <p className="text-gray-700 font-medium">{staff.dept}</p>
                        <p className="text-xs text-gray-400">{staff.spec}</p>
                      </td>
                      <td className="p-4">
                        <StatusBadge status={staff.status} />
                      </td>
                      <td className="p-4">
                        <div className="flex flex-col gap-1 text-xs text-gray-500">
                          <span className="flex items-center gap-1"><Mail size={10}/> {staff.email}</span>
                          <span className="flex items-center gap-1"><Phone size={10}/> {staff.phone}</span>
                        </div>
                      </td>
                      <td className="p-4 text-right pr-6">
                        <button className="p-2 hover:bg-white rounded-full text-gray-400 hover:text-blue-600 transition-colors">
                          <MoreVertical size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default StaffMaster;