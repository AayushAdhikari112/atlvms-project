import React from "react";
import { Search, Filter, Video, MoreVertical, CheckCircle2, Clock, AlertTriangle } from "lucide-react";

const VideoLibrary = () => {
  // Mock data for the table
  const videos = [
    { id: 1, name: "highway_cam_01.mp4", date: "24 May 2025, 08:30 AM", status: "Completed", violations: 12, size: "145 MB", duration: "10:05" },
    { id: 2, name: "intersection_main.avi", date: "23 May 2025, 14:15 PM", status: "Processing", violations: 3, size: "89 MB", duration: "05:20" },
    { id: 3, name: "dashcam_fleet_04.mp4", date: "22 May 2025, 09:00 AM", status: "Completed", violations: 0, size: "210 MB", duration: "15:30" },
    { id: 4, name: "toll_booth_south.mp4", date: "21 May 2025, 18:45 PM", status: "Failed", violations: 0, size: "54 MB", duration: "03:10" },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Video Library</h1>
          <p className="text-slate-500 text-sm mt-1">Manage and review uploaded traffic footage</p>
        </div>
        <div className="flex gap-3">
          <div className="relative">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="text" placeholder="Search videos..." className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white shadow-sm" />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 shadow-sm transition">
            <Filter size={18} /> Filter
          </button>
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-slate-50 border-b border-gray-200 text-slate-600">
              <tr>
                <th className="px-6 py-4 font-semibold">Video File</th>
                <th className="px-6 py-4 font-semibold">Upload Date</th>
                <th className="px-6 py-4 font-semibold">Duration &bull; Size</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold">Violations</th>
                <th className="px-6 py-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-slate-700">
              {videos.map((vid) => (
                <tr key={vid.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 flex items-center gap-3">
                    <div className="p-2.5 bg-blue-50 text-blue-600 rounded-lg"><Video size={18} /></div>
                    <span className="font-medium text-slate-900">{vid.name}</span>
                  </td>
                  <td className="px-6 py-4 text-slate-500">{vid.date}</td>
                  <td className="px-6 py-4 text-slate-500">{vid.duration} &bull; {vid.size}</td>
                  <td className="px-6 py-4">
                    {vid.status === "Completed" && <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 text-xs font-semibold"><CheckCircle2 size={14}/> Completed</span>}
                    {vid.status === "Processing" && <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-blue-50 text-blue-700 text-xs font-semibold"><Clock size={14}/> Processing</span>}
                    {vid.status === "Failed" && <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-red-50 text-red-700 text-xs font-semibold"><AlertTriangle size={14}/> Failed</span>}
                  </td>
                  <td className="px-6 py-4">
                    {vid.violations > 0 ? <span className="inline-flex px-2.5 py-1 rounded-md bg-orange-100 text-orange-700 text-xs font-bold">{vid.violations} Found</span> : <span className="text-slate-400">None</span>}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 text-slate-400 hover:text-blue-600 transition-colors rounded-lg hover:bg-blue-50"><MoreVertical size={18} /></button>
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

export default VideoLibrary;