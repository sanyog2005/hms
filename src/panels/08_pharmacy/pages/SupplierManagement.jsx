import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Building2, ShoppingCart, Plus, Search, 
  Phone, Mail, MapPin, Truck, CheckCircle2, 
  Clock, AlertCircle, Package, FileText, 
  ArrowRight, ShieldCheck, Box, RefreshCcw,
  Star, Send
} from 'lucide-react';

// --- Mock Data ---
const SUPPLIERS = [
  { 
    id: 'SUP-001', name: 'Global Pharma Corp', contact: 'Rajeev Sharma',
    email: 'orders@globalpharma.in', phone: '+91 98765 43210',
    categories: ['Antibiotics', 'Endocrinology'], status: 'Active', rating: 4.8,
    address: 'Phase 2, Industrial Area, Okhla, New Delhi'
  },
  { 
    id: 'SUP-002', name: 'Lifeline Med-Tech', contact: 'Anita Desai',
    email: 'sales@lifelinemed.com', phone: '+91 99887 76655',
    categories: ['Surgicals', 'Cardiology'], status: 'Active', rating: 4.5,
    address: 'Sector 62, Electronic City, Noida'
  },
  { 
    id: 'SUP-003', name: 'Bio-Gen Logistics', contact: 'Vikram Singh',
    email: 'supply@biogen.in', phone: '+91 91234 56789',
    categories: ['Vaccines', 'Cold Chain'], status: 'Review', rating: 3.2,
    address: 'Plot 45, Udyog Vihar, Gurugram'
  }
];

const PURCHASE_ORDERS = [
  {
    id: 'PO-2026-142', supplierId: 'SUP-001', supplierName: 'Global Pharma Corp',
    date: 'Mar 12, 2026', expectedDelivery: 'Mar 15, 2026', status: 'Dispatched',
    totalAmount: 145000,
    items: [
      { name: 'Amoxicillin 500mg (Box of 100)', qty: 50, unitPrice: 1200 },
      { name: 'Azithromycin 250mg (Box of 50)', qty: 100, unitPrice: 850 }
    ]
  },
  {
    id: 'PO-2026-143', supplierId: 'SUP-003', supplierName: 'Bio-Gen Logistics',
    date: 'Mar 14, 2026', expectedDelivery: 'Mar 16, 2026', status: 'Draft',
    totalAmount: 84000,
    items: [
      { name: 'Insulin Glargine Vials', qty: 200, unitPrice: 420 }
    ]
  },
  {
    id: 'PO-2026-140', supplierId: 'SUP-002', supplierName: 'Lifeline Med-Tech',
    date: 'Mar 10, 2026', expectedDelivery: 'Mar 12, 2026', status: 'Delivered',
    totalAmount: 45600,
    items: [
      { name: 'Surgical Masks (N95) - Pack of 50', qty: 40, unitPrice: 650 },
      { name: 'Sterile Gloves (Size 7) - Box', qty: 20, unitPrice: 980 }
    ]
  }
];

// --- Sub-Components ---

const StatCard = ({ title, value, subtitle, icon: Icon, color }) => (
  <div className="bg-white p-5 rounded-[2rem] border border-slate-100 shadow-sm flex items-start gap-4 transition-all hover:shadow-md">
    <div className={`p-3 rounded-2xl ${color} bg-opacity-10 shrink-0`}>
      <Icon size={24} className={color.replace('bg-', 'text-')} />
    </div>
    <div>
      <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">{title}</p>
      <h3 className="text-3xl font-black text-slate-900">{value}</h3>
      <p className="text-[10px] text-slate-400 font-bold uppercase mt-1">{subtitle}</p>
    </div>
  </div>
);

// --- Main Page Component ---

const SupplierManagement = () => {
  const [viewMode, setViewMode] = useState('suppliers'); // 'suppliers' | 'orders'
  const [searchQuery, setSearchQuery] = useState('');
  
  const [activeSupplierId, setActiveSupplierId] = useState(SUPPLIERS[0].id); // null = Add Form
  const [activeOrderId, setActiveOrderId] = useState(PURCHASE_ORDERS[0].id);
  
  const [isProcessing, setIsProcessing] = useState(false);

  const activeSupplier = useMemo(() => SUPPLIERS.find(s => s.id === activeSupplierId), [activeSupplierId]);
  const activeOrder = useMemo(() => PURCHASE_ORDERS.find(o => o.id === activeOrderId), [activeOrderId]);

  const filteredSuppliers = useMemo(() => SUPPLIERS.filter(s => s.name.toLowerCase().includes(searchQuery.toLowerCase())), [searchQuery]);
  const filteredOrders = useMemo(() => PURCHASE_ORDERS.filter(o => o.supplierName.toLowerCase().includes(searchQuery.toLowerCase()) || o.id.toLowerCase().includes(searchQuery.toLowerCase())), [searchQuery]);

  const handleAction = (actionName) => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      alert(`${actionName} completed successfully.`);
      if(viewMode === 'suppliers' && !activeSupplier) setActiveSupplierId(SUPPLIERS[0].id);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 max-w-[1400px] mx-auto">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Supplier & Procurement</h1>
          <p className="text-slate-500 text-sm font-medium mt-1">Manage vendor relationships, draft purchase orders, and track deliveries.</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => { setViewMode('orders'); setActiveOrderId(PURCHASE_ORDERS[1].id); }}
            className="px-5 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl text-sm font-bold shadow-sm hover:bg-slate-50 transition-all flex items-center gap-2"
          >
            <FileText size={18} /> Draft New PO
          </button>
          <button 
            onClick={() => { setViewMode('suppliers'); setActiveSupplierId(null); }}
            className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-bold shadow-md shadow-indigo-200 hover:bg-indigo-700 transition-all flex items-center gap-2"
          >
            <Plus size={18} /> Add Supplier
          </button>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto">
        
        {/* KPI STATS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard title="Active Vendors" value={SUPPLIERS.length} subtitle="Approved Suppliers" icon={Building2} color="bg-blue-500" />
          <StatCard title="Active POs" value="02" subtitle="In Transit / Draft" icon={ShoppingCart} color="bg-amber-500" />
          <StatCard title="Pending Deliveries" value="01" subtitle="Expected Today" icon={Truck} color="bg-indigo-500" />
          <StatCard title="Monthly Spend" value="₹ 4.2L" subtitle="Procurement Total" icon={CheckCircle2} color="bg-emerald-500" />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
          
          {/* LEFT COLUMN: Dual Master List (5 cols) */}
          <div className="xl:col-span-5 space-y-6">
            
            {/* Context Switcher & Search */}
            <div className="bg-white p-4 rounded-[2rem] border border-slate-200 shadow-sm space-y-4">
              <div className="flex bg-slate-100 p-1 rounded-xl">
                <button 
                  onClick={() => setViewMode('suppliers')}
                  className={`flex-1 py-2.5 rounded-lg text-sm font-bold transition-all flex items-center justify-center gap-2 ${viewMode === 'suppliers' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                >
                  <Building2 size={16}/> Directory
                </button>
                <button 
                  onClick={() => setViewMode('orders')}
                  className={`flex-1 py-2.5 rounded-lg text-sm font-bold transition-all flex items-center justify-center gap-2 ${viewMode === 'orders' ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                >
                  <ShoppingCart size={16}/> Purchase Orders
                </button>
              </div>

              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" 
                  placeholder={viewMode === 'suppliers' ? "Search Vendor Name..." : "Search PO Number or Vendor..."}
                  value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none text-sm transition-all font-medium"
                />
              </div>
            </div>

            {/* Dynamic Master List */}
            <div className="bg-white rounded-[2rem] border border-slate-200 shadow-sm overflow-hidden flex flex-col min-h-[500px]">
              <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
                <span className="text-xs font-black text-slate-400 uppercase tracking-widest">
                  {viewMode === 'suppliers' ? 'Supplier Directory' : 'Order Ledger'}
                </span>
                <span className={`py-0.5 px-2 rounded-full text-[10px] font-bold ${viewMode === 'suppliers' ? 'bg-indigo-100 text-indigo-700' : 'bg-emerald-100 text-emerald-700'}`}>
                  {viewMode === 'suppliers' ? filteredSuppliers.length : filteredOrders.length} Items
                </span>
              </div>
              
              <div className="flex-1 overflow-y-auto custom-scrollbar p-3 space-y-2">
                <AnimatePresence mode="wait">
                  
                  {/* SUPPLIERS LIST */}
                  {viewMode === 'suppliers' && (
                    <motion.div key="sup-list" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-2">
                      {filteredSuppliers.map(sup => {
                        const isActive = activeSupplierId === sup.id;
                        return (
                          <button
                            key={sup.id} onClick={() => setActiveSupplierId(sup.id)}
                            className={`w-full text-left p-4 rounded-2xl transition-all flex items-start justify-between border-2 group ${
                              isActive ? 'bg-indigo-50/50 border-indigo-600 shadow-sm ring-2 ring-indigo-50' : 'bg-white border-slate-100 hover:border-indigo-200 hover:bg-slate-50'
                            }`}
                          >
                            <div className="flex items-start gap-4">
                              <div className={`p-3 rounded-xl shrink-0 transition-colors ${isActive ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-500'}`}>
                                <Building2 size={20}/>
                              </div>
                              <div>
                                <h3 className={`font-black text-sm mb-0.5 ${isActive ? 'text-indigo-900' : 'text-slate-900'}`}>{sup.name}</h3>
                                <p className={`text-[10px] font-bold uppercase tracking-widest ${isActive ? 'text-indigo-600' : 'text-slate-500'} mb-1`}>{sup.categories[0]}</p>
                                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">{sup.id}</p>
                              </div>
                            </div>
                            <div className="text-right shrink-0 pl-2">
                              <span className={`inline-block mb-2 px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-wider border ${
                                sup.status === 'Active' ? 'bg-emerald-50 text-emerald-600 border-emerald-200' : 'bg-amber-50 text-amber-600 border-amber-200'
                              }`}>
                                {sup.status}
                              </span>
                              <p className={`text-[10px] font-bold flex items-center justify-end gap-1 ${isActive ? 'text-indigo-500' : 'text-amber-500'}`}>
                                <Star size={10} className="fill-current" /> {sup.rating}
                              </p>
                            </div>
                          </button>
                        );
                      })}
                    </motion.div>
                  )}

                  {/* PURCHASE ORDERS LIST */}
                  {viewMode === 'orders' && (
                    <motion.div key="po-list" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-2">
                      {filteredOrders.map(order => {
                        const isActive = activeOrderId === order.id;
                        return (
                          <button
                            key={order.id} onClick={() => setActiveOrderId(order.id)}
                            className={`w-full text-left p-4 rounded-2xl transition-all flex items-start justify-between border-2 group ${
                              isActive ? 'bg-emerald-50/50 border-emerald-600 shadow-sm ring-2 ring-emerald-50' : 'bg-white border-slate-100 hover:border-emerald-200 hover:bg-slate-50'
                            }`}
                          >
                            <div className="flex items-start gap-4">
                              <div className={`p-3 rounded-xl shrink-0 transition-colors ${
                                isActive ? 'bg-emerald-600 text-white' : 
                                order.status === 'Delivered' ? 'bg-slate-100 text-slate-500' : 'bg-blue-50 text-blue-500'
                              }`}>
                                {order.status === 'Delivered' ? <Package size={20}/> : <ShoppingCart size={20}/>}
                              </div>
                              <div>
                                <h3 className={`font-black text-sm mb-0.5 ${isActive ? 'text-emerald-900' : 'text-slate-900'}`}>{order.supplierName}</h3>
                                <p className={`text-xs font-bold ${isActive ? 'text-emerald-700' : 'text-slate-600'} mb-1`}>₹{order.totalAmount.toLocaleString()}</p>
                                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">{order.id}</p>
                              </div>
                            </div>
                            <div className="text-right shrink-0 pl-2">
                              <span className={`inline-block mb-2 px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-wider border ${
                                order.status === 'Draft' ? 'bg-slate-100 text-slate-600 border-slate-200' :
                                order.status === 'Dispatched' ? 'bg-blue-50 text-blue-600 border-blue-200' : 'bg-emerald-50 text-emerald-600 border-emerald-200'
                              }`}>
                                {order.status}
                              </span>
                              <p className={`text-[10px] font-bold ${isActive ? 'text-emerald-600' : 'text-slate-400'}`}>{order.date}</p>
                            </div>
                          </button>
                        );
                      })}
                    </motion.div>
                  )}

                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Detail/Action Workspace (7 cols) */}
          <div className="xl:col-span-7">
            <AnimatePresence mode="wait">
              
              {/* STATE 1: SUPPLIER DIRECTORY VIEW */}
              {viewMode === 'suppliers' && activeSupplier && (
                <motion.div
                  key={`sup-${activeSupplier.id}`}
                  initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                  className="bg-white rounded-[2.5rem] border border-slate-200 shadow-xl overflow-hidden flex flex-col sticky top-8 min-h-[700px]"
                >
                  <div className="p-8 bg-slate-900 text-white relative overflow-hidden">
                    <div className="relative z-10">
                      <div className="flex justify-between items-start mb-4">
                        <span className={`px-3 py-1 border rounded-lg text-[10px] font-black uppercase tracking-widest ${
                          activeSupplier.status === 'Active' ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30' : 'bg-amber-500/20 text-amber-300 border-amber-500/30'
                        }`}>
                          {activeSupplier.status} VENDOR
                        </span>
                        <span className="text-sm font-mono text-slate-400">{activeSupplier.id}</span>
                      </div>
                      
                      <h2 className="text-3xl font-black mb-2">{activeSupplier.name}</h2>
                      
                      <div className="flex flex-wrap items-center gap-2 mt-4">
                         {activeSupplier.categories.map(cat => (
                           <span key={cat} className="text-[10px] font-black uppercase tracking-widest bg-white/10 px-3 py-1 rounded-full border border-white/10 text-indigo-200">{cat}</span>
                         ))}
                      </div>
                    </div>
                    <Building2 size={160} className="absolute -bottom-10 -right-10 text-white/5 rotate-12" />
                  </div>

                  <div className="p-8 bg-slate-50/50 flex-1 flex flex-col">
                    
                    <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest mb-4">Contact & Details</h3>
                    
                    <div className="bg-white border border-slate-200 p-6 rounded-3xl shadow-sm space-y-4 mb-8">
                      <div className="flex items-center gap-4 border-b border-slate-100 pb-4">
                        <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl"><User size={20}/></div>
                        <div>
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-0.5">Key Account Manager</p>
                          <p className="font-bold text-slate-900">{activeSupplier.contact}</p>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="flex items-center gap-3 text-sm font-medium text-slate-700">
                          <Phone size={16} className="text-slate-400"/> {activeSupplier.phone}
                        </div>
                        <div className="flex items-center gap-3 text-sm font-medium text-slate-700">
                          <Mail size={16} className="text-slate-400"/> {activeSupplier.email}
                        </div>
                        <div className="flex items-start gap-3 text-sm font-medium text-slate-700 sm:col-span-2">
                          <MapPin size={16} className="text-slate-400 shrink-0 mt-0.5"/> {activeSupplier.address}
                        </div>
                      </div>
                    </div>

                    <div className="mt-auto grid grid-cols-2 gap-4">
                      <button className="py-4 bg-white border border-slate-200 text-slate-700 rounded-2xl font-black text-sm shadow-sm hover:bg-slate-50 transition-all flex items-center justify-center gap-2">
                        Edit Profile
                      </button>
                      <button 
                        onClick={() => { setViewMode('orders'); setActiveOrderId(PURCHASE_ORDERS[1].id); }}
                        className="py-4 bg-indigo-600 text-white rounded-2xl font-black text-sm shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all flex items-center justify-center gap-2"
                      >
                        <FileText size={18}/> Draft PO for Vendor
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* STATE 2: ADD SUPPLIER FORM */}
              {viewMode === 'suppliers' && !activeSupplier && (
                <motion.div
                  key="add-sup-form"
                  initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                  className="bg-white rounded-[2.5rem] border border-slate-200 shadow-xl overflow-hidden flex flex-col sticky top-8 min-h-[700px]"
                >
                  <div className="p-6 border-b border-slate-100 bg-slate-50/50">
                    <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                      <Plus size={20} className="text-indigo-600" /> Register New Supplier
                    </h2>
                  </div>

                  <div className="p-6 flex-1 overflow-y-auto">
                    <form onSubmit={(e) => { e.preventDefault(); handleAction('Supplier registration'); }} className="space-y-6">
                      
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Company / Vendor Name *</label>
                        <input type="text" placeholder="e.g., Apex Pharmaceuticals" required className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none text-sm font-bold text-slate-800" />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Contact Person *</label>
                          <input type="text" placeholder="Name" required className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none text-sm font-bold text-slate-800" />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Primary Category *</label>
                          <select required className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none text-sm font-bold text-slate-700 appearance-none">
                            <option value="">Select...</option>
                            <option value="General Pharma">General Pharma</option>
                            <option value="Surgicals & Consumables">Surgicals & Consumables</option>
                            <option value="Vaccines & Cold Chain">Vaccines & Cold Chain</option>
                          </select>
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Email Address</label>
                          <input type="email" placeholder="email@company.com" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none text-sm font-bold text-slate-800" />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Phone Number *</label>
                          <input type="tel" placeholder="+91..." required className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none text-sm font-bold text-slate-800" />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Full Address</label>
                        <textarea placeholder="Warehouse or HQ Address" rows="3" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none text-sm font-bold text-slate-800 resize-none"></textarea>
                      </div>

                      <button 
                        type="submit" disabled={isProcessing}
                        className="w-full py-4 mt-4 bg-indigo-600 text-white rounded-2xl font-black text-lg shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all flex items-center justify-center gap-2"
                      >
                        {isProcessing ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : 'Register Supplier'}
                      </button>
                    </form>
                  </div>
                </motion.div>
              )}

              {/* STATE 3: PURCHASE ORDER VIEW */}
              {viewMode === 'orders' && activeOrder && (
                <motion.div
                  key={`po-${activeOrder.id}`}
                  initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                  className="bg-white rounded-[2.5rem] border border-slate-200 shadow-xl overflow-hidden flex flex-col sticky top-8 min-h-[700px]"
                >
                  <div className="p-8 bg-slate-900 text-white relative overflow-hidden">
                    <div className="relative z-10 flex justify-between items-start">
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <span className={`px-3 py-1 border rounded-lg text-[10px] font-black uppercase tracking-widest ${
                            activeOrder.status === 'Draft' ? 'bg-slate-500/20 text-slate-300 border-slate-500/30' : 
                            activeOrder.status === 'Dispatched' ? 'bg-blue-500/20 text-blue-300 border-blue-500/30' : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                          }`}>
                            {activeOrder.status} PO
                          </span>
                          <span className="text-sm font-mono text-slate-400">{activeOrder.id}</span>
                        </div>
                        <h2 className="text-3xl font-black mb-1 leading-tight">{activeOrder.supplierName}</h2>
                        <p className="text-slate-400 text-sm font-medium flex items-center gap-2 mt-2">
                          <Clock size={14}/> Ordered: {activeOrder.date}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Total Value</p>
                        <p className="text-3xl font-black text-emerald-400 drop-shadow-md">₹{activeOrder.totalAmount.toLocaleString()}</p>
                      </div>
                    </div>
                    <ShoppingCart size={160} className="absolute -bottom-10 -right-10 text-white/5 rotate-12" />
                  </div>

                  <div className="p-8 bg-slate-50/50 flex-1 flex flex-col">
                    
                    <div className="flex justify-between items-end mb-4">
                      <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest">Requested Items</h3>
                      {activeOrder.status === 'Dispatched' && (
                        <span className="text-xs font-bold text-blue-600 flex items-center gap-1"><Truck size={14}/> Expected: {activeOrder.expectedDelivery}</span>
                      )}
                    </div>
                    
                    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm mb-8">
                      <table className="w-full text-left text-sm">
                        <thead className="bg-slate-50 text-[10px] font-black uppercase text-slate-400 tracking-widest border-b border-slate-100">
                          <tr>
                            <th className="px-5 py-3">Item Description</th>
                            <th className="px-5 py-3 text-center">Req Qty</th>
                            <th className="px-5 py-3 text-right">Amount</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {activeOrder.items.map((item, idx) => (
                            <tr key={idx} className="group hover:bg-slate-50/50">
                              <td className="px-5 py-4 font-bold text-slate-800">{item.name}</td>
                              <td className="px-5 py-4 text-center text-slate-600 font-medium">{item.qty}</td>
                              <td className="px-5 py-4 text-right font-black text-slate-900 font-mono">₹{(item.qty * item.unitPrice).toLocaleString()}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    <div className="mt-auto">
                      {activeOrder.status === 'Draft' && (
                        <div className="grid grid-cols-2 gap-4">
                          <button className="py-4 bg-white border border-slate-200 text-slate-700 rounded-2xl font-black text-sm shadow-sm hover:bg-slate-50 transition-all">Edit Draft</button>
                          <button onClick={(e) => { e.preventDefault(); handleAction('PO Submission'); }} disabled={isProcessing} className="py-4 bg-emerald-600 text-white rounded-2xl font-black text-sm shadow-lg shadow-emerald-200 hover:bg-emerald-700 transition-all flex justify-center items-center gap-2">
                            {isProcessing ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"/> : <><Send size={18}/> Submit to Vendor</>}
                          </button>
                        </div>
                      )}
                      {activeOrder.status === 'Dispatched' && (
                        <button onClick={(e) => { e.preventDefault(); handleAction('Goods Receipt'); }} disabled={isProcessing} className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-black text-sm shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all flex justify-center items-center gap-2">
                          {isProcessing ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"/> : <><ShieldCheck size={18}/> Mark as Received (Update Stock)</>}
                        </button>
                      )}
                      {activeOrder.status === 'Delivered' && (
                        <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-2xl flex items-center gap-3">
                           <CheckCircle2 size={24} className="text-emerald-500 shrink-0" />
                           <div>
                             <p className="text-sm font-bold text-emerald-900">Delivery Completed</p>
                             <p className="text-xs text-emerald-700 mt-0.5">Inventory ledger was automatically updated.</p>
                           </div>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}

            </AnimatePresence>
          </div>

        </div>
      </div>
    </div>
  );
};

export default SupplierManagement;