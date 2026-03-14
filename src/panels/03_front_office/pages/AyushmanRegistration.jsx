import React from 'react';
import { QrCode, CheckCircle, RefreshCw } from 'lucide-react';

const AyushmanRegistration = () => {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
        <img src="https://upload.wikimedia.org/wikipedia/en/c/c5/Ayushman_Bharat_Yojana_Logo.svg" alt="ABHA" className="h-8 mr-3"/>
        Ayushman Bharat Registration
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Left: Scan */}
        <div className="bg-white p-8 rounded shadow text-center border-2 border-dashed border-gray-300">
          <div className="mx-auto w-48 h-48 bg-gray-100 flex items-center justify-center rounded-lg mb-4">
            <QrCode size={64} className="text-gray-400" />
          </div>
          <button className="bg-blue-600 text-white px-6 py-2 rounded-full font-medium hover:bg-blue-700 transition">
            Start Camera / Upload QR
          </button>
          <p className="text-sm text-gray-500 mt-4">Scan Patient's PM-JAY Card to auto-fill details.</p>
        </div>

        {/* Right: Data Preview */}
        <div className="bg-white p-6 rounded shadow border">
          <div className="flex justify-between items-center mb-4 border-b pb-2">
            <h3 className="font-bold text-gray-700">Beneficiary Data</h3>
            <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded">Waiting for Scan...</span>
          </div>

          <div className="space-y-4 text-gray-400">
            <div className="h-4 bg-gray-100 rounded w-3/4"></div>
            <div className="h-4 bg-gray-100 rounded w-1/2"></div>
            <div className="h-4 bg-gray-100 rounded w-5/6"></div>
          </div>
          
          <div className="mt-8 pt-4 border-t text-center">
            <button disabled className="w-full bg-gray-300 text-white py-2 rounded cursor-not-allowed flex justify-center items-center">
               <RefreshCw size={16} className="mr-2"/> Fetch from NIC Server
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
export default AyushmanRegistration;