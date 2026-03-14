import React from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Clock } from 'lucide-react';

const OPDQueue = () => {
  const navigate = useNavigate();
  const patients = [
    { id: 101, name: 'Rajesh Kumar', age: 45, gender: 'M', reason: 'High Fever', token: 'A-12' },
    { id: 102, name: 'Suman Singh', age: 32, gender: 'F', reason: 'Joint Pain', token: 'A-13' },
  ];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">OPD Waiting Queue</h1>
      
      <div className="bg-white rounded shadow overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-100 text-gray-600 text-sm">
            <tr>
              <th className="p-4">Token</th>
              <th className="p-4">Patient Details</th>
              <th className="p-4">Reason</th>
              <th className="p-4">Wait Time</th>
              <th className="p-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {patients.map((p) => (
              <tr key={p.id} className="hover:bg-blue-50 transition">
                <td className="p-4 font-bold text-lg text-blue-600">{p.token}</td>
                <td className="p-4">
                  <div className="flex items-center">
                    <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center mr-3 text-gray-500">
                      <User size={16}/>
                    </div>
                    <div>
                      <p className="font-semibold">{p.name}</p>
                      <p className="text-xs text-gray-500">{p.age} Yrs / {p.gender}</p>
                    </div>
                  </div>
                </td>
                <td className="p-4 text-gray-600">{p.reason}</td>
                <td className="p-4 text-sm text-orange-500 flex items-center">
                  <Clock size={14} className="mr-1"/> 15 mins
                </td>
                <td className="p-4 text-right">
                  <button 
                    onClick={() => navigate(`/doctor/consultation/${p.id}`)}
                    className="bg-green-600 text-white px-4 py-2 rounded shadow hover:bg-green-700 font-medium"
                  >
                    Consult
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
export default OPDQueue;