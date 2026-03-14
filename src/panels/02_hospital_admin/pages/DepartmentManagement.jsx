import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Building2, Users, Stethoscope, Activity, 
  Plus, Search, Edit, Trash2, MoreVertical, 
  Clock, DollarSign, Heart, Brain, Baby, Bone,
  CheckCircle2, AlertCircle, Settings
} from 'lucide-react';

// --- Mock Data ---
const DEPARTMENTS = [
  {
    id: 'dept_cardio',
    name: 'Cardiology',
    head: 'Dr. Sarah Jenkins',
    icon: Heart,
    color: 'bg-rose-500',
    status: 'Active',
    stats: { doctors: 12, nurses: 24, beds: 45, occupancy: 88 },
    doctors: [
      { id: 'd1', name: 'Dr. Sarah Jenkins', role: 'Head of Cardiology', status: 'Available', initials: 'SJ' },
      { id: 'd2', name: 'Dr. Marcus Webb', role: 'Interventional Cardiologist', status: 'In Surgery', initials: 'MW' },
      { id: 'd3', name: 'Dr. Anita Desai', role: 'Pediatric Cardiologist', status: 'On Leave', initials: 'AD' },
    ],
    services: [
      { id: 's1', name: 'Echocardiogram', duration: '45 mins', price: '₹ 2,500', status: 'Active' },
      { id: 's2', name: 'Angioplasty', duration: '2 hours', price: '₹ 85,000', status: 'Active' },
      { id: 's3', name: 'ECG/EKG', duration: '15 mins', price: '₹ 500', status: 'Active' },
      { id: 's4', name: 'Cardiac Stress Test', duration: '1 hour', price: '₹ 3,200', status: 'Maintenance' },
    ]
  },
  {
    id: 'dept_neuro',
    name: 'Neurology',
    head: 'Dr. Rahul Verma',
    icon: Brain,
    color: 'bg-purple-500',
    status: 'Active',
    stats: { doctors: 8, nurses: 16, beds: 30, occupancy: 75 },
    doctors: [
      { id: 'd4', name: 'Dr. Rahul Verma', role: 'Head of Neurology', status: 'Available', initials: 'RV' },
      { id: 'd5', name: 'Dr. Emily Chen', role: 'Neurosurgeon', status: 'Available', initials: 'EC' },
    ],
    services: [
      { id: 's5', name: 'EEG', duration: '1 hour', price: '₹ 3,000', status: 'Active' },
      { id: 's6', name: 'Brain MRI', duration: '45 mins', price: '₹ 8,500', status: 'Active' },
    ]
  },
  {
    id: 'dept_peds',
    name: 'Pediatrics',
    head: 'Dr. Priya Singh',
    icon: Baby,
    color: 'bg-blue-500',
    status: 'Active',
    stats: { doctors: 15, nurses: 30, beds: 60, occupancy: 92 },
    doctors: [
      { id: 'd6', name: 'Dr. Priya Singh', role: 'Head of Pediatrics', status: 'Consulting', initials: 'PS' },
    ],
    services: [
      { id: 's7', name: 'Vaccination', duration: '15 mins', price: '₹ 800', status: 'Active' },
      { id: 's8', name: 'General Checkup', duration: '30 mins', price: '₹ 1,000', status: 'Active' },
    ]
  },
  {
    id: 'dept_ortho',
    name: 'Orthopedics',
    head: 'Dr. Vikram Das',
    icon: Bone,
    color: 'bg-amber-500',
    status: 'Maintenance',
    stats: { doctors: 10, nurses: 20, beds: 40, occupancy: 40 },
    doctors: [
      { id: 'd7', name: 'Dr. Vikram Das', role: 'Head Surgeon', status: 'Available', initials: 'VD' },
    ],
    services: [
      { id: 's9', name: 'Joint Replacement', duration: '3 hours', price: '₹ 1,50,000', status: 'Active' },
      { id: 's10', name: 'Physiotherapy', duration: '1 hour', price: '₹ 1,200', status: 'Temporarily Unavailable' },
    ]
  }
];

// --- Sub-Components ---

const StatCard = ({ title, value, subtitle, icon: Icon, color }) => (
  <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-start gap-4 transition-all hover:shadow-md">
    <div className={`p-3 rounded-xl ${color} bg-opacity-10 shrink-0`}>
      <Icon size={22} className={color.replace('bg-', 'text-')} />
    </div>
    <div>
      <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider mb-1">{title}</p>
      <h3 className="text-2xl font-bold text-slate-900">{value}</h3>
      <p className="text-xs text-slate-400 mt-1">{subtitle}</p>
    </div>
  </div>
);

// --- Main Dashboard Component ---

const DepartmentManagement = () => {
  const [activeDeptId, setActiveDeptId] = useState(DEPARTMENTS[0].id);
  const [activeTab, setActiveTab] = useState('doctors'); // 'doctors' or 'services'
  const [searchQuery, setSearchQuery] = useState('');

  const activeDept = DEPARTMENTS.find(d => d.id === activeDeptId);
  const filteredDepartments = DEPARTMENTS.filter(d => d.name.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Departments</h1>
          <p className="text-slate-500 text-sm mt-1">Manage hospital wards, assign medical staff, and configure services.</p>
        </div>
        <button className="px-5 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-medium hover:bg-indigo-700 transition-colors shadow-md shadow-indigo-200 flex items-center gap-2">
          <Plus size={18} /> Create Department
        </button>
      </div>

      {/* KPI STATS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Total Departments" value={DEPARTMENTS.length} subtitle="1 undergoing maintenance" icon={Building2} color="bg-blue-500" />
        <StatCard title="Total Specialists" value="45" subtitle="Across all departments" icon={Stethoscope} color="bg-emerald-500" />
        <StatCard title="Active Services" value="124" subtitle="Clinical & Diagnostic" icon={Activity} color="bg-indigo-500" />
        <StatCard title="Avg. Occupancy" value="73%" subtitle="Overall bed utilization" icon={Users} color="bg-purple-500" />
      </div>

      {/* MASTER-DETAIL LAYOUT */}
      <div className="flex flex-col lg:flex-row gap-6">
        
        {/* LEFT PANEL: Department Directory */}
        <div className="w-full lg:w-80 flex-shrink-0 flex flex-col gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search departments..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all text-sm shadow-sm" 
            />
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm flex-1">
            <div className="px-4 py-3 border-b border-slate-100 bg-slate-50 flex justify-between items-center">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Directory</span>
            </div>
            <div className="max-h-[600px] overflow-y-auto custom-scrollbar p-2 space-y-1">
              {filteredDepartments.map(dept => {
                const Icon = dept.icon;
                const isActive = activeDeptId === dept.id;
                return (
                  <button
                    key={dept.id}
                    onClick={() => {
                      setActiveDeptId(dept.id);
                      setActiveTab('doctors'); // Reset tab on switch
                    }}
                    className={`w-full text-left p-3 rounded-xl transition-all flex items-center gap-3 ${
                      isActive ? 'bg-indigo-50 border border-indigo-100 shadow-sm' : 'hover:bg-slate-50 border border-transparent'
                    }`}
                  >
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-white shrink-0 shadow-sm ${dept.color}`}>
                      <Icon size={20} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className={`font-bold text-sm truncate ${isActive ? 'text-indigo-900' : 'text-slate-800'}`}>{dept.name}</h3>
                      <p className="text-xs text-slate-500 truncate mt-0.5">{dept.head}</p>
                    </div>
                    {dept.status === 'Maintenance' && (
                      <AlertCircle size={14} className="text-amber-500 shrink-0 tooltip" title="Maintenance" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* RIGHT PANEL: Department Details & Management */}
        <div className="flex-1 bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col min-h-[600px] overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeDeptId}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col h-full"
            >
              
              {/* Department Header */}
              <div className="p-6 border-b border-slate-100">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-md ${activeDept.color}`}>
                      <activeDept.icon size={28} />
                    </div>
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <h2 className="text-2xl font-bold text-slate-900">{activeDept.name}</h2>
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide border ${
                          activeDept.status === 'Active' ? 'bg-emerald-50 text-emerald-600 border-emerald-200' : 'bg-amber-50 text-amber-600 border-amber-200'
                        }`}>
                          {activeDept.status}
                        </span>
                      </div>
                      <p className="text-sm text-slate-500 font-medium">Head of Department: <span className="text-slate-700">{activeDept.head}</span></p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button className="p-2.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-colors border border-slate-200 tooltip" title="Department Settings">
                      <Settings size={18} />
                    </button>
                    <button className="p-2.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-colors border border-slate-200 tooltip" title="Edit Department">
                      <Edit size={18} />
                    </button>
                  </div>
                </div>

                {/* Micro Stats */}
                <div className="flex items-center gap-6 mt-6 pt-6 border-t border-slate-100">
                  <div className="flex items-center gap-2">
                    <div className="p-2 bg-slate-50 rounded-lg"><Stethoscope size={16} className="text-slate-500"/></div>
                    <div><p className="text-[10px] text-slate-400 font-bold uppercase">Doctors</p><p className="font-semibold text-sm">{activeDept.stats.doctors}</p></div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="p-2 bg-slate-50 rounded-lg"><Users size={16} className="text-slate-500"/></div>
                    <div><p className="text-[10px] text-slate-400 font-bold uppercase">Nurses</p><p className="font-semibold text-sm">{activeDept.stats.nurses}</p></div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="p-2 bg-slate-50 rounded-lg"><Activity size={16} className="text-slate-500"/></div>
                    <div><p className="text-[10px] text-slate-400 font-bold uppercase">Occupancy</p><p className="font-semibold text-sm">{activeDept.stats.occupancy}%</p></div>
                  </div>
                </div>
              </div>

              {/* Tabs */}
              <div className="flex border-b border-slate-100 bg-slate-50/50 px-6">
                <button 
                  onClick={() => setActiveTab('doctors')}
                  className={`py-4 px-4 text-sm font-semibold transition-colors border-b-2 ${activeTab === 'doctors' ? 'border-indigo-600 text-indigo-700' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
                >
                  Assigned Doctors
                </button>
                <button 
                  onClick={() => setActiveTab('services')}
                  className={`py-4 px-4 text-sm font-semibold transition-colors border-b-2 ${activeTab === 'services' ? 'border-indigo-600 text-indigo-700' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
                >
                  Clinical Services
                </button>
              </div>

              {/* Tab Content Areas */}
              <div className="flex-1 overflow-y-auto bg-slate-50/30 p-6">
                <AnimatePresence mode="wait">
                  
                  {/* DOCTORS TAB */}
                  {activeTab === 'doctors' && (
                    <motion.div key="doctors" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }}>
                      <div className="flex justify-between items-center mb-6">
                        <h3 className="font-bold text-slate-800 text-lg">Medical Staff</h3>
                        <button className="px-4 py-2 bg-white border border-slate-200 text-indigo-600 rounded-lg text-sm font-medium hover:bg-indigo-50 transition-colors shadow-sm flex items-center gap-2">
                          <Plus size={16} /> Assign Doctor
                        </button>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {activeDept.doctors.map(doc => (
                          <div key={doc.id} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between group hover:border-indigo-200 transition-colors">
                            <div className="flex items-center gap-3">
                              <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm ${activeDept.color}`}>
                                {doc.initials}
                              </div>
                              <div>
                                <h4 className="font-bold text-slate-800 text-sm">{doc.name}</h4>
                                <p className="text-xs text-slate-500">{doc.role}</p>
                              </div>
                            </div>
                            <div className="flex flex-col items-end gap-2">
                              <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                                doc.status === 'Available' ? 'bg-emerald-100 text-emerald-700' : 
                                doc.status === 'In Surgery' ? 'bg-rose-100 text-rose-700' : 'bg-slate-100 text-slate-600'
                              }`}>
                                {doc.status}
                              </span>
                              <button className="text-slate-400 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100">
                                <Trash2 size={14} />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {/* SERVICES TAB */}
                  {activeTab === 'services' && (
                    <motion.div key="services" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }}>
                      <div className="flex justify-between items-center mb-6">
                        <h3 className="font-bold text-slate-800 text-lg">Procedures & Services</h3>
                        <button className="px-4 py-2 bg-white border border-slate-200 text-indigo-600 rounded-lg text-sm font-medium hover:bg-indigo-50 transition-colors shadow-sm flex items-center gap-2">
                          <Plus size={16} /> Add Service
                        </button>
                      </div>

                      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
                        <table className="w-full text-sm text-left">
                          <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-100">
                            <tr>
                              <th className="p-4">Service Name</th>
                              <th className="p-4">Duration</th>
                              <th className="p-4">Base Price</th>
                              <th className="p-4">Status</th>
                              <th className="p-4 text-right">Actions</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {activeDept.services.map(service => (
                              <tr key={service.id} className="hover:bg-slate-50 transition-colors">
                                <td className="p-4 font-semibold text-slate-800">{service.name}</td>
                                <td className="p-4 text-slate-500 flex items-center gap-1.5 pt-4.5"><Clock size={14}/> {service.duration}</td>
                                <td className="p-4 font-medium text-slate-700">{service.price}</td>
                                <td className="p-4">
                                  <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wide flex items-center gap-1 w-max ${
                                    service.status === 'Active' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'
                                  }`}>
                                    {service.status === 'Active' ? <CheckCircle2 size={12}/> : <AlertCircle size={12}/>}
                                    {service.status}
                                  </span>
                                </td>
                                <td className="p-4 text-right">
                                  <button className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded transition-colors mr-1"><Edit size={16}/></button>
                                  <button className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors"><Trash2 size={16}/></button>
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

            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
};

export default DepartmentManagement;