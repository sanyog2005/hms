import React, { useState } from 'react';
import { Microscope, FileImage, Search, Check } from 'lucide-react';

const LabOrders = () => {
  const [category, setCategory] = useState('PATHOLOGY');

  // Mock Tests Database
  const pathologyTests = ['Complete Blood Count (CBC)', 'Lipid Profile', 'Liver Function Test (LFT)', 'Blood Sugar Fasting', 'HbA1c', 'Urine Routine'];
  const radiologyTests = ['X-Ray Chest PA View', 'MRI Brain', 'USG Abdomen', 'CT Scan Head', 'X-Ray Knee Joint'];

  const currentList = category === 'PATHOLOGY' ? pathologyTests : radiologyTests;

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Investigation Orders</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Left: Test Selection */}
        <div className="md:col-span-2 bg-white rounded shadow h-[500px] flex flex-col">
          {/* Tabs */}
          <div className="flex border-b">
            <button 
              onClick={() => setCategory('PATHOLOGY')}
              className={`flex-1 py-4 text-sm font-bold flex items-center justify-center ${category === 'PATHOLOGY' ? 'border-b-2 border-blue-600 text-blue-600 bg-blue-50' : 'text-gray-500 hover:bg-gray-50'}`}
            >
              <Microscope size={18} className="mr-2"/> Pathology (Lab)
            </button>
            <button 
              onClick={() => setCategory('RADIOLOGY')}
              className={`flex-1 py-4 text-sm font-bold flex items-center justify-center ${category === 'RADIOLOGY' ? 'border-b-2 border-blue-600 text-blue-600 bg-blue-50' : 'text-gray-500 hover:bg-gray-50'}`}
            >
              <FileImage size={18} className="mr-2"/> Radiology (Imaging)
            </button>
          </div>

          {/* Search */}
          <div className="p-4 border-b">
            <div className="relative">
              <input type="text" placeholder={`Search ${category} tests...`} className="w-full pl-10 p-3 border rounded bg-gray-50" />
              <Search className="absolute left-3 top-3.5 text-gray-400" size={18}/>
            </div>
          </div>

          {/* List */}
          <div className="flex-1 overflow-y-auto p-2">
            {currentList.map((test, i) => (
              <label key={i} className="flex items-center p-3 hover:bg-blue-50 rounded cursor-pointer border-b border-gray-100 last:border-0">
                <input type="checkbox" className="w-5 h-5 text-blue-600 mr-4 rounded focus:ring-blue-500" />
                <span className="text-gray-700 font-medium">{test}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Right: Order Summary */}
        <div className="bg-white rounded shadow p-6 flex flex-col h-[500px]">
          <h3 className="font-bold text-gray-800 mb-4 flex items-center">
            Selected Orders <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded ml-2">2</span>
          </h3>
          
          <div className="flex-1 overflow-y-auto space-y-3 mb-4">
            <div className="flex justify-between items-start text-sm border-b pb-2">
              <span>Complete Blood Count</span>
              <span className="text-red-500 cursor-pointer">×</span>
            </div>
            <div className="flex justify-between items-start text-sm border-b pb-2">
              <span>X-Ray Chest PA View</span>
              <span className="text-red-500 cursor-pointer">×</span>
            </div>
          </div>

          <div className="mb-4">
             <label className="block text-sm font-medium mb-1">Priority</label>
             <select className="w-full border p-2 rounded">
               <option>Routine</option>
               <option>Urgent / STAT</option>
               <option>Pre-Op</option>
             </select>
          </div>

          <div className="mb-4">
             <label className="block text-sm font-medium mb-1">Clinical Indication</label>
             <input type="text" className="w-full border p-2 rounded" placeholder="e.g. Fever > 5 days" />
          </div>

          <button className="w-full bg-blue-600 text-white py-3 rounded font-bold shadow hover:bg-blue-700">
             Sign & Place Order
          </button>
        </div>

      </div>
    </div>
  );
};

export default LabOrders;