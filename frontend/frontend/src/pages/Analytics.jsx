import React from "react";
import { BarChart3, Calendar } from "lucide-react";

const Analytics = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Analytics</h1>
          <p className="text-slate-500 text-sm mt-1">System performance and violation trends</p>
        </div>
        <button className="px-4 py-2 bg-white border border-gray-200 text-slate-700 rounded-lg text-sm font-medium shadow-sm hover:bg-slate-50 transition flex items-center gap-2">
          <Calendar size={18} /> This Month
        </button>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8 text-center flex flex-col items-center justify-center min-h-[400px]">
        <div className="w-20 h-20 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mb-6">
          <BarChart3 size={40} />
        </div>
        <h2 className="text-xl font-bold text-slate-800 mb-2">Analytics Dashboard Coming Soon</h2>
        <p className="text-slate-500 max-w-md mx-auto">Detailed charts and graphs for traffic violations are currently being processed. Check back later to view trends.</p>
      </div>
    </div>
  );
};

export default Analytics;