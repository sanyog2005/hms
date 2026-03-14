import React from 'react';
import { Siren } from 'lucide-react';

const EmergencyReg = () => {
  return (
    <div className="p-6 bg-red-50 min-h-screen">
      <div className="max-w-3xl mx-auto bg-white p-8 rounded-lg shadow-xl border-t-8 border-red-600">
        <div className="flex items-center mb-6 text-red-600">
          <Siren size={40} className="mr-3 animate-pulse" />
          <h1 className="text-3xl font-bold">Emergency Admission (Casualty)</h1>
        </div>
        
        <p className="mb-6 text-gray-600 bg-red-50 p-3 rounded border border-red-100">
          <strong>Protocol:</strong> Capture minimum details now. Complete full registration after stabilization.
        </p>

        <div className="space-y-6">
          <div>
             <label className="block text-sm font-bold text-gray-700">Triage Priority</label>
             <div className="flex gap-4 mt-2">
                <label className="flex items-center space-x-2 bg-red-100 p-3 rounded border border-red-200 w-full cursor-pointer">
                   <input type="radio" name="triage" className="w-5 h-5 text-red-600" defaultChecked />
                   <span className="font-bold text-red-700">Red (Immediate Life Threat)</span>
                </label>
                <label className="flex items-center space-x-2 bg-yellow-100 p-3 rounded border border-yellow-200 w-full cursor-pointer">
                   <input type="radio" name="triage" className="w-5 h-5 text-yellow-600" />
                   <span className="font-bold text-yellow-700">Yellow (Urgent)</span>
                </label>
             </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
             <div>
                <label className="block text-sm font-medium">Patient Name (or Unknown)</label>
                <input type="text" className="w-full border-2 border-gray-300 p-3 rounded font-bold" placeholder="Unknown Male 1" />
             </div>
             <div>
                <label className="block text-sm font-medium">Approx Age</label>
                <input type="number" className="w-full border-2 border-gray-300 p-3 rounded" placeholder="35" />
             </div>
             <div>
                <label className="block text-sm font-medium">Brought By (Name/Contact)</label>
                <input type="text" className="w-full border-2 border-gray-300 p-3 rounded" />
             </div>
             <div>
                <label className="block text-sm font-medium">Doctor Assigned</label>
                <select className="w-full border-2 border-gray-300 p-3 rounded">
                  <option>Dr. Emergency (Duty)</option>
                </select>
             </div>
          </div>

          <div className="pt-6">
             <button className="w-full bg-red-600 text-white text-xl font-bold py-4 rounded hover:bg-red-700 shadow-lg">
               ADMIT & PRINT WRISTBAND
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};
export default EmergencyReg;