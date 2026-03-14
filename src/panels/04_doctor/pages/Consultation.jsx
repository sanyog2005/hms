import React, { useState } from 'react';
import { FileText, Plus, FlaskConical, Save } from 'lucide-react';

const Consultation = () => {
  const [activeTab, setActiveTab] = useState('clinical'); // clinical, rx, labs

  return (
    <div className="p-6 h-screen flex flex-col">
      {/* Patient Header */}
      <div className="bg-white p-4 rounded shadow mb-4 flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold">Rajesh Kumar (45/M)</h2>
          <p className="text-sm text-gray-500">ID: P-2024-0912 | Blood: O+ | Allergies: Penicillin</p>
        </div>
        <div className="text-right">
          <p className="font-bold text-red-600">Vitals (Nurse Entry)</p>
          <p className="text-sm">BP: 130/85 | Temp: 99.1°F | SpO2: 98%</p>
        </div>
      </div>

      {/* Main Workspace */}
      <div className="flex-1 flex gap-4 overflow-hidden">
        
        {/* Left Sidebar: Tabs */}
        <div className="w-64 bg-white rounded shadow p-2 flex flex-col gap-2">
          <button onClick={() => setActiveTab('clinical')} className={`p-3 text-left rounded font-medium ${activeTab === 'clinical' ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-50'}`}>
            Clinical Notes
          </button>
          <button onClick={() => setActiveTab('rx')} className={`p-3 text-left rounded font-medium ${activeTab === 'rx' ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-50'}`}>
            Prescription (Rx)
          </button>
          <button onClick={() => setActiveTab('labs')} className={`p-3 text-left rounded font-medium ${activeTab === 'labs' ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-50'}`}>
            Lab & Radiology
          </button>
          <button className="p-3 text-left rounded font-medium hover:bg-gray-50 text-gray-600">
            Previous History
          </button>
        </div>

        {/* Center: Content Area */}
        <div className="flex-1 bg-white rounded shadow p-6 overflow-y-auto">
          
          {/* 1. Clinical Notes View */}
          {activeTab === 'clinical' && (
            <div className="space-y-4">
              <h3 className="font-bold text-lg border-b pb-2">Clinical Notes & Diagnosis</h3>
              <div>
                <label className="block text-sm font-medium mb-1">Chief Complaint</label>
                <textarea className="w-full border p-2 rounded h-24" placeholder="e.g. Fever for 3 days, body ache..."></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Provisional Diagnosis (ICD-10)</label>
                <input type="text" className="w-full border p-2 rounded" placeholder="Search ICD-10 Code..." />
              </div>
            </div>
          )}

          {/* 2. Prescription View */}
          {activeTab === 'rx' && (
            <div>
               <h3 className="font-bold text-lg border-b pb-2 mb-4 flex justify-between">
                 <span>E-Prescription</span>
                 <button className="text-sm bg-blue-50 text-blue-600 px-3 py-1 rounded">+ Add Medicine</button>
               </h3>
               <table className="w-full text-sm text-left">
                 <thead className="bg-gray-50">
                   <tr><th>Medicine</th><th>Dosage</th><th>Duration</th><th>Instruction</th></tr>
                 </thead>
                 <tbody>
                   <tr className="border-b">
                     <td className="p-3"><input className="border p-1 rounded w-full" placeholder="Paracetamol 650" /></td>
                     <td className="p-3"><input className="border p-1 rounded w-full" placeholder="1-0-1" /></td>
                     <td className="p-3"><input className="border p-1 rounded w-full" placeholder="3 Days" /></td>
                     <td className="p-3"><input className="border p-1 rounded w-full" placeholder="After food" /></td>
                   </tr>
                 </tbody>
               </table>
            </div>
          )}

          {/* 3. Labs View */}
          {activeTab === 'labs' && (
             <div>
                <h3 className="font-bold text-lg border-b pb-2 mb-4">Investigation Orders</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="border p-4 rounded hover:bg-gray-50 cursor-pointer flex items-center">
                    <input type="checkbox" className="mr-3 h-5 w-5" />
                    <span>CBC (Complete Blood Count)</span>
                  </div>
                  <div className="border p-4 rounded hover:bg-gray-50 cursor-pointer flex items-center">
                     <input type="checkbox" className="mr-3 h-5 w-5" />
                     <span>Chest X-Ray PA View</span>
                  </div>
                  <div className="border p-4 rounded hover:bg-gray-50 cursor-pointer flex items-center">
                     <input type="checkbox" className="mr-3 h-5 w-5" />
                     <span>Lipid Profile</span>
                  </div>
                </div>
             </div>
          )}
        </div>
      </div>

      {/* Footer Actions */}
      <div className="mt-4 flex justify-end space-x-4">
        <button className="px-6 py-3 border rounded-lg bg-white text-gray-700">Save as Draft</button>
        <button className="px-6 py-3 bg-blue-600 text-white rounded-lg font-bold flex items-center shadow-lg hover:bg-blue-700">
          <Save className="mr-2" size={20} /> Finalize & Print
        </button>
      </div>
    </div>
  );
};
export default Consultation;