import React from "react";
import { FileText, Download, Calendar, Filter, FileSpreadsheet, Search } from "lucide-react";

const Reports = () => {
  const reports = [
    { id: "REP-2025-05", name: "Monthly Compliance Summary", date: "May 01, 2025", type: "PDF", size: "2.4 MB" },
    { id: "REP-2025-04B", name: "Intersection 4 Incident Log", date: "Apr 28, 2025", type: "CSV", size: "1.1 MB" },
    { id: "REP-2025-04A", name: "Weekly Speeding Hotspots", date: "Apr 24, 2025", type: "PDF", size: "3.5 MB" },
    { id: "REP-2025-03C", name: "System Accuracy Audit", date: "Apr 15, 2025", type: "PDF", size: "1.8 MB" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 tracking-tight">Reports</h1>
          <p className="text-slate-500 text-sm mt-1">Generate and download compliance reports</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-xl text-sm font-medium shadow-sm hover:bg-slate-50 transition flex items-center gap-2">
            <Calendar size={18} /> Select Date Range
          </button>
          <button className="px-4 py-2 bg-indigo-600 text-white rounded-xl text-sm font-medium shadow-md shadow-indigo-200 hover:bg-indigo-700 transition flex items-center gap-2">
            <FileText size={18} /> Generate New Report
          </button>
        </div>
      </div>

      {/* Reports Table */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-white">
          <h2 className="text-lg font-bold text-slate-800">Available Downloads</h2>
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input type="text" placeholder="Search reports..." className="pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-slate-50" />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 text-slate-500 text-sm border-b border-slate-100">
                <th className="px-6 py-4 font-medium">Report Name</th>
                <th className="px-6 py-4 font-medium">Date Generated</th>
                <th className="px-6 py-4 font-medium">Format</th>
                <th className="px-6 py-4 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="text-sm divide-y divide-slate-50">
              {reports.map((report) => (
                <tr key={report.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4 font-medium text-slate-800 flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${report.type === 'PDF' ? 'bg-rose-50 text-rose-600' : 'bg-emerald-50 text-emerald-600'}`}>
                      {report.type === 'PDF' ? <FileText size={18} /> : <FileSpreadsheet size={18} />}
                    </div>
                    {report.name}
                  </td>
                  <td className="px-6 py-4 text-slate-500">{report.date}</td>
                  <td className="px-6 py-4"><span className="px-2.5 py-1 bg-slate-100 text-slate-600 rounded-md text-xs font-semibold">{report.type} &bull; {report.size}</span></td>
                  <td className="px-6 py-4 text-right">
                    <button className="inline-flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-indigo-600 hover:text-indigo-700 bg-indigo-50 hover:bg-indigo-100 rounded-lg transition-colors"><Download size={16} /> Download</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Reports;