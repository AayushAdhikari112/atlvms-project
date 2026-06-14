import React from "react";
import { FileText, Download, Calendar, Filter } from "lucide-react";

const Reports = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Reports</h1>
          <p className="text-slate-500 text-sm mt-1">Generate and download compliance reports</p>
        </div>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium shadow-sm hover:bg-blue-700 transition flex items-center gap-2">
          <Download size={18} /> Generate New Report
        </button>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8 text-center flex flex-col items-center justify-center min-h-[400px]">
        <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mb-6">
          <FileText size={40} />
        </div>
        <h2 className="text-xl font-bold text-slate-800 mb-2">No Reports Generated Yet</h2>
        <p className="text-slate-500 max-w-md mx-auto mb-6">You haven't generated any reports. Use the button above to create your first violation summary report.</p>
        <div className="flex gap-4">
          <button className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-medium transition flex items-center gap-2"><Calendar size={18} /> Select Date Range</button>
          <button className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-medium transition flex items-center gap-2"><Filter size={18} /> Apply Filters</button>
        </div>
      </div>
    </div>
  );
};

export default Reports;