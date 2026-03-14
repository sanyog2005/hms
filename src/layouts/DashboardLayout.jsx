import React, { useState, useEffect } from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LogOut, Menu, User, Bell, ChevronLeft, ChevronRight,
  LayoutDashboard, Settings, Users, Activity, 
  Stethoscope, ClipboardCheck, CreditCard, 
  Pill, TestTube, Truck, FileText, Database, Shield,Calendar,Bed,
  icons,AlertCircle,AlertTriangle
} from 'lucide-react';
import { ROLES } from '../utils/roleMapping';

// --- MENU CONFIG WITH ICONS ---
const MENU_ITEMS = {
  [ROLES.SUPER_ADMIN]: [
    { name: 'Hospital Management', path: '/super-admin/hospitals', icon: Building2 },
    // { name: 'Onboard New', path: '/super-admin/hospitals/new', icon: PlusCircle },
    { name: 'Hospital Settings', path: '/super-admin/hospitalsSettings', icon: Settings },
    { name: 'Role Management', path: '/super-admin/RoleManagement', icon: Shield },
      { name: 'Staff Management', path: '/super-admin/StaffManagement', icon: Users },
        { name: 'System Logs', path: '/super-admin/SystemLogs', icon: Activity },
          { name: 'Reports & Analytics', path: '/super-admin/ReportsAnalytics', icon: FileBarChart },

       

    // { name: 'PM-JAY Packages', path: '/super-admin/pmjay-packages', icon: FileText },
    // { name: 'Rate Master', path: '/super-admin/rate-master', icon: CreditCard },
    // { name: 'Global Roles', path: '/super-admin/roles', icon: Shield },
    // { name: 'Subscriptions', path: '/super-admin/subscriptions', icon: CalendarClock },
    // { name: 'API Logs', path: '/super-admin/logs/api', icon: Database },
    // { name: 'Audit Logs', path: '/super-admin/logs/audit', icon: ClipboardCheck },
    // { name: 'Backups', path: '/super-admin/backups', icon: HardDrive },
  ],
  [ROLES.HOSPITAL_ADMIN]: [
    { name: 'Dashboard', path: '/hospital-admin/dashboard', icon: LayoutDashboard },
    
    { name: 'User Mgmt', path: '/hospital-admin/users', icon: Users },
    { name: 'Departments', path: '/hospital-admin/departments', icon: Grid },
    { name: 'Doctors', path: '/hospital-admin/doctors', icon: Stethoscope },
    { name: 'Appointments', path: '/hospital-admin/appointments', icon: Calendar },
       { name: 'Bed Management', path: '/hospital-admin/beds', icon: Bed },
    { name: 'Billing & Finance', path: '/hospital-admin/billing', icon: CreditCard },
    { name: 'Reports & Analytics', path: '/hospital-admin/reports', icon: FileBarChart },





    // { name: 'Staff Master', path: '/hospital-admin/staff', icon: Stethoscope },
    // { name: 'Billing Rules', path: '/hospital-admin/billing-rules', icon: FileBarChart },
    // { name: 'Inventory', path: '/hospital-admin/inventory', icon: Package },
    // { name: 'Payroll', path: '/hospital-admin/hr-payroll', icon: Banknote },
    // { name: 'Settings', path: '/hospital-admin/settings', icon: Settings },
  ],
  
   [ROLES.RECEPTIONIST]: [
    { name: 'Dashboard', path: '/front-office/dashboard' , icon: LayoutDashboard },
    { name: 'New Registration', path: '/front-office/registration',icon: PlusCircle },
    // { name: 'Ayushman Check', path: '/front-office/ayushman-check',icons: Building2 },
    { name: 'Book Appointment', path: '/front-office/appointments', icon: Calendar },
    { name: 'Token Management', path: '/front-office/queue', icon: CalendarClock },
    { name: 'Pharmacy', path: '/front-office/pharmacy', icon: Pill },
    { name: 'Prescription Management', path: '/front-office/prescriptions', icon: FileText },
    { name: 'Emergency Entry', path: '/front-office/emergency', icon: AlertTriangle },
    // { name: 'Enquiry & Pass', path: '/front-office/enquiry' },
    { name: 'Patient Search', path: '/front-office/search' , icon : Activity},
    
    { name: 'Medicine Inventory', path: '/front-office/medicine-inventory', icon: Database },
    {name: 'Supplier Management', path: '/front-office/supplier-management', icon: Truck},
      
    { name: 'Pharmacy Billing', path: '/front-office/pharmacy-billing', icon: CreditCard }
  ],

  [ROLES.DOCTOR]: [
    { name: 'My Dashboard', path: '/doctor/dashboard', icon: LayoutDashboard },
    { name: 'Patient List', path: '/doctor/patients', icon: Users },
      { name: 'Appointments', path: '/doctor/appointments', icon: Calendar },
      { name: 'Consultation', path: '/doctor/consultation', icon: Stethoscope },
        { name: 'Prescription Manager', path: '/doctor/prescription', icon: Pill },
          { name: 'Lab Orders', path: '/doctor/lab-orders', icon: TestTube },
            { name: 'Radiology Dashboard', path: '/doctor/radiology', icon: Truck },
              { name: 'Follow-Up Management', path: '/doctor/follow-ups', icon: FileText },


    



    // { name: 'OPD Queue', path: '/doctor/opd-queue' },
    // { name: 'IPD Rounds', path: '/doctor/ipd-rounds' },
    // { name: 'Discharge Summary', path: '/doctor/discharge-summary' },
    // { name: 'Teleconsultation', path: '/doctor/teleconsultation' },
    // { name: 'clinical-notes', path: '/doctor/clinical-notes' },
    // { name: 'prescription', path: '/doctor/prescription' },
    // { name: 'lab-orders', path: '/doctor/lab-orders' },
  ],

  [ROLES.ACOUNT]: [
    { name: 'Dashboard', path: '/account/dashboard', icon: LayoutDashboard },
    { name: 'Financial Reports', path: '/account/reports', icon: FileBarChart },
    { name: 'Billing Management', path: '/account/billing', icon: CreditCard },
    { name: 'Expense Tracking', path: '/account/expenses', icon: Banknote },
    { name: 'Payement Management', path: '/account/payments', icon: Package },
  ],
  [ROLES.NURSE]: [
    { name: 'Dashboard', path: '/nurse/dashboard', icon: LayoutDashboard },
    { name: 'Medication Administration', path: '/nurse/medication', icon: Pill },
    { name: 'Nursing Notes', path: '/nurse/Nursingnotes', icon: FileText },
    { name: 'Bed Management', path: '/nurse/bedManagement', icon: Bed },
    { name: 'Patient Monitoring', path: '/nurse/PatientMonitoring', icon: Stethoscope },
  
  ],
  [ROLES.RADIO]: [
    { name: 'Dashboard', path: '/radio/dashboard', icon: LayoutDashboard },
    { name: 'Requests', path: '/radio/requests', icon: FileBarChart },
    { name: 'Imaging Upload', path: '/radio/upload', icon: Database },
    { name: 'Reports', path: '/radio/reports', icon: FileText },
  ],
  [ROLES.LAB]: [
    { name: 'Dashboard', path: '/lab/dashboard', icon: LayoutDashboard },
    { name: 'Test Requests', path: '/lab/requests', icon: FileBarChart }, 
    { name: 'Sample Collection', path: '/lab/collection', icon: TestTube },
    { name: 'Test Results', path: '/lab/results', icon: ClipboardCheck },
    { name: 'Lab Reports', path: '/lab/reports', icon: FileText },
  ],
  [ROLES.PHARMACY]: [
    { name: 'Dashboard', path: '/pharmacy/dashboard', icon: LayoutDashboard },
    { name: 'Inventory', path: '/pharmacy/inventory', icon: Package },
    { name: 'Prescriptions', path: '/pharmacy/prescriptions', icon: Pill },
    { name: 'Billing', path: '/pharmacy/billing', icon: CreditCard },
  ],
  [ROLES.PATIENT]: [
    { name: 'Dashboard', path: '/patient/dashboard', icon: LayoutDashboard },
    { name: 'My Appointments', path: '/patient/appointments', icon: Calendar },
    { name: 'Medical Records', path: '/patient/records', icon: FileText },
    { name: 'Prescriptions', path: '/patient/prescriptions', icon: Pill },
    { name: 'Lab Results', path: '/patient/lab-results', icon: TestTube },
    { name: 'Radiology Images', path: '/patient/radiology', icon: Truck },
    { name: 'Billing & Payments', path: '/patient/billing', icon: CreditCard },
  ],
  // ... (Add icons for other roles similarly. Using generic defaults below for brevity)
  DEFAULT: [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Profile', path: '/profile', icon: User },
  ]
};

// Fallback Icon Helper
const getIcon = (IconComponent) => IconComponent || Activity;

import { 
  Building2, PlusCircle, CalendarClock, HardDrive, 
  Grid, FileBarChart, Package, Banknote, BedDouble 
} from 'lucide-react';
import BedManagement from '../panels/02_hospital_admin/pages/BedManagement';
import PatientList from '../panels/04_doctor/pages/PatientList';
import PharmacyBilling from '../panels/03_front_office/pages/PharmacyBilling';
import MedicineInventory from '../panels/03_front_office/pages/MedicineInventory';

const DashboardLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const [userRole, setUserRole] = useState('DEFAULT');

  useEffect(() => {
    setUserRole(localStorage.getItem('userRole') || 'DEFAULT');
  }, []);

  const sidebarLinks = MENU_ITEMS[userRole] || MENU_ITEMS.DEFAULT;

  const handleLogout = () => {
    localStorage.clear();
    navigate('/');
  };

  // Variants for Framer Motion
  const sidebarVariants = {
    open: { width: 280, transition: { type: "spring", stiffness: 300, damping: 30 } },
    closed: { width: 80, transition: { type: "spring", stiffness: 300, damping: 30 } }
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans">
      
      {/* --- SIDEBAR --- */}
      <motion.aside 
        initial={false}
        animate={isSidebarOpen ? "open" : "closed"}
        variants={sidebarVariants}
        className="bg-slate-900 text-white flex flex-col shadow-2xl relative z-20 border-r border-slate-800"
      >
        {/* Toggle Button (Floating) */}
        <button 
          onClick={() => setSidebarOpen(!isSidebarOpen)}
          className="absolute -right-3 top-9 bg-indigo-600 text-white p-1 rounded-full shadow-lg border-2 border-slate-900 hover:bg-indigo-500 transition-colors z-50"
        >
          {isSidebarOpen ? <ChevronLeft size={14} /> : <ChevronRight size={14} />}
        </button>

        {/* Brand Header */}
        <div className="h-20 flex items-center px-6 border-b border-slate-800/50">
          <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/30 flex-shrink-0">
             <Activity size={20} className="text-white" />
          </div>
          <AnimatePresence>
            {isSidebarOpen && (
              <motion.div 
                initial={{ opacity: 0, x: -10 }} 
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="ml-3 overflow-hidden whitespace-nowrap"
              >
                <h1 className="font-bold text-lg tracking-tight">MediCore</h1>
                <p className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold">HMS Portal</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Navigation List */}
        <nav className="flex-1 px-3 py-6 space-y-1 overflow-y-auto scrollbar-hide">
          {sidebarLinks.map((item) => {
            const isActive = location.pathname.includes(item.path);
            const Icon = getIcon(item.icon);

            return (
              <Link
                key={item.path}
                to={item.path}
                className={`
                  relative flex items-center px-3 py-3 rounded-xl transition-all duration-200 group
                  ${isActive ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/50' : 'text-slate-400 hover:bg-slate-800/50 hover:text-white'}
                `}
              >
                <div className={`flex items-center justify-center transition-colors ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-white'}`}>
                  <Icon size={22} strokeWidth={isActive ? 2.5 : 2} />
                </div>
                
                <AnimatePresence>
                  {isSidebarOpen && (
                    <motion.span 
                      initial={{ opacity: 0, x: -10 }} 
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      className="ml-3 font-medium text-sm whitespace-nowrap"
                    >
                      {item.name}
                    </motion.span>
                  )}
                </AnimatePresence>
                
                {/* Active Indicator Dot */}
                {!isSidebarOpen && isActive && (
                  <motion.div 
                    layoutId="activeDot"
                    className="absolute right-2 w-1.5 h-1.5 bg-white rounded-full" 
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* User Profile Footer */}
        <div className="p-4 border-t border-slate-800/50 bg-slate-900/50">
           <div className={`flex items-center ${isSidebarOpen ? 'justify-between' : 'justify-center'}`}>
              <div className="flex items-center gap-3">
                 <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-emerald-400 to-cyan-500 p-[2px]">
                    <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center text-xs font-bold text-white">
                       {userRole.charAt(0)}
                    </div>
                 </div>
                 {isSidebarOpen && (
                    <div className="overflow-hidden">
                       <p className="text-sm font-bold text-white truncate w-24">Dr. User</p>
                       <p className="text-xs text-slate-500 truncate w-24 capitalize">{userRole.replace('_', ' ').toLowerCase()}</p>
                    </div>
                 )}
              </div>
              
              {isSidebarOpen && (
                 <button 
                   onClick={handleLogout}
                   className="p-2 text-slate-400 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors"
                   title="Logout"
                 >
                    <LogOut size={18} />
                 </button>
              )}
           </div>
        </div>
      </motion.aside>

      {/* --- MAIN CONTENT --- */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden relative z-10">
        
        {/* Top Header */}
        <header className="h-16 bg-white/80 backdrop-blur-md border-b border-slate-200 flex items-center justify-between px-6 z-20 sticky top-0">
           
           {/* Breadcrumbs / Page Title */}
           <div className="flex items-center gap-4">
              <h2 className="text-xl font-bold text-slate-800">
                {sidebarLinks.find(l => location.pathname.includes(l.path))?.name || 'Dashboard'}
              </h2>
           </div>

           {/* Right Actions */}
           <div className="flex items-center gap-4">
              
              {/* Search Bar (Hidden on Mobile) */}
              <div className="hidden md:flex items-center bg-slate-100 rounded-lg px-3 py-1.5 border border-transparent focus-within:border-indigo-300 focus-within:ring-2 focus-within:ring-indigo-100 transition-all w-64">
                 <Search size={16} className="text-slate-400 mr-2" />
                 <input 
                   type="text" 
                   placeholder="Global Search..." 
                   className="bg-transparent border-none outline-none text-sm text-slate-700 w-full placeholder:text-slate-400"
                 />
                 <span className="text-xs text-slate-400 border border-slate-200 rounded px-1.5 py-0.5">⌘K</span>
              </div>

              {/* Notification Bell */}
              <button className="relative p-2 text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-full transition-colors">
                 <Bell size={20} />
                 <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-red-500 border-2 border-white rounded-full"></span>
              </button>

              <div className="h-8 w-px bg-slate-200 mx-2 hidden md:block"></div>

              {/* Role Badge */}
              <span className="hidden md:inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-50 text-indigo-700 border border-indigo-100 uppercase tracking-wide">
                 {userRole.replace('_', ' ')}
              </span>
           </div>
        </header>

        {/* Page Content Scroll Area */}
        <main className="flex-1 overflow-y-auto bg-slate-50 p-6 scroll-smooth">
           <div className="max-w-7xl mx-auto">
              <Outlet />
           </div>
        </main>

      </div>
    </div>
  );
};

// Simple Icon component for the top search bar since we didn't import it at the top
const Search = ({ size, className }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <circle cx="11" cy="11" r="8"></circle>
    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
  </svg>
);

export default DashboardLayout;