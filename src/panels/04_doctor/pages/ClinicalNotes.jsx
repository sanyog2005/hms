import React from 'react';
import { Save, FileText, AlertCircle, Activity } from 'lucide-react';

const ClinicalNotes = () => {
  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Clinical Notes</h1>
          <p className="text-gray-500">Patient: Rajesh Kumar (45/M) | ID: P-24-901</p>
        </div>
        <button className="bg-blue-600 text-white px-6 py-2 rounded flex items-center hover:bg-blue-700">
          <Save size={18} className="mr-2" /> Save Notes
        </button>
      </div>

      {/* Vitals Summary (Read Only from Nurse) */}
      <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg mb-6 flex justify-between items-center">
        <div className="flex items-center space-x-6">
          <div className="flex items-center text-blue-800 font-medium">
            <Activity size={20} className="mr-2" /> Vitals:
          </div>
          <div><span className="text-gray-500 text-xs uppercase">BP</span> <span className="font-bold">130/80</span></div>
          <div><span className="text-gray-500 text-xs uppercase">Pulse</span> <span className="font-bold">82 bpm</span></div>
          <div><span className="text-gray-500 text-xs uppercase">Temp</span> <span className="font-bold text-red-600">101°F</span></div>
          <div><span className="text-gray-500 text-xs uppercase">SpO2</span> <span className="font-bold">98%</span></div>
        </div>
        <div className="bg-white px-3 py-1 rounded text-xs font-bold text-red-600 border border-red-200 flex items-center">
          <AlertCircle size={12} className="mr-1"/> High Fever
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Left Col: Complaints & History */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded shadow">
            <h3 className="font-bold text-gray-700 mb-4 border-b pb-2">Chief Complaint (CC)</h3>
            <textarea 
              className="w-full border p-3 rounded focus:ring-2 focus:ring-blue-500 outline-none h-32" 
              placeholder="e.g. Patient complains of severe headache and fever since 2 days..." 
            />
          </div>

          <div className="bg-white p-6 rounded shadow">
            <h3 className="font-bold text-gray-700 mb-4 border-b pb-2">History of Present Illness (HPI)</h3>
            <textarea 
              className="w-full border p-3 rounded focus:ring-2 focus:ring-blue-500 outline-none h-32" 
              placeholder="Describe the progression of symptoms..." 
            />
          </div>
        </div>

        {/* Right Col: Diagnosis & Allergies */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded shadow">
            <h3 className="font-bold text-gray-700 mb-4 border-b pb-2">Diagnosis (ICD-10)</h3>
            
            <div className="relative mb-4">
               <input 
                  type="text" 
                  placeholder="Search ICD-10 Code (e.g. Dengue)..." 
                  className="w-full pl-4 p-3 border rounded bg-gray-50 focus:bg-white transition"
               />
               <span className="absolute right-3 top-3 text-xs text-gray-400">🔍</span>
            </div>

            <div className="space-y-2">
               <div className="flex justify-between items-center bg-blue-50 p-2 rounded border border-blue-100">
                  <span className="text-sm font-medium">A90 - Dengue fever [classical dengue]</span>
                  <button className="text-red-500 text-xs hover:underline">Remove</button>
               </div>
               <div className="flex justify-between items-center bg-blue-50 p-2 rounded border border-blue-100">
                  <span className="text-sm font-medium">R50.9 - Fever, unspecified</span>
                  <button className="text-red-500 text-xs hover:underline">Remove</button>
               </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <h3 className="font-bold text-gray-700 mb-4 border-b pb-2">Allergies & Risk Factors</h3>
            <div className="flex flex-wrap gap-2">
               <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-medium">Sulpha Drugs</span>
               <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-medium">Peanuts</span>
               <button className="text-blue-600 text-sm hover:underline px-2">+ Add Allergy</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClinicalNotes;