import React, { useState, useRef } from 'react';
import { 
  Clock, CheckCircle2, Activity, HardDrive, Video, Camera, 
  AlertTriangle, Car, TrendingUp, Upload, X, Calendar, 
  Layers, ChevronRight, MapPin, FileText 
} from "lucide-react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();
  const [selectedFile, setSelectedFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);

  // Mock Data for Charts and Tables
  const totalViolations = 251;
  const violationDistributionData = [
    { name: "Speeding", value: 124, color: "#6366f1" },
    { name: "Red Light", value: 85, color: "#f97316" },
    { name: "Illegal U-Turn", value: 42, color: "#10b981" },
  ];

  const topCameras = [
    { name: "Cam_North_Hwy", location: "Mile Marker 42", count: 124 },
    { name: "Cam_Intersection_4th", location: "Downtown", count: 85 },
    { name: "Cam_Toll_South", location: "City Limits", count: 42 },
  ];

  const recentDetections = [
    { id: "V-8492", amount: "Red Light", source: "Cam_North_Main", status: "Pending" },
    { id: "V-8491", amount: "Speeding", source: "dashcam_04.mp4", status: "Verified" },
    { id: "V-8490", amount: "Illegal U-Turn", source: "highway_mon.avi", status: "Verified" },
    { id: "V-8489", amount: "Speeding", source: "Cam_Toll_South", status: "Verified" },
  ];

  const pendingReviewsCount = 12;

  // Handle file selection via input click
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith('video/')) {
      setSelectedFile(file);
    }
  };

  // Handle drag and drop events
  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('video/')) {
      setSelectedFile(file);
    }
  };

  return (
    <div className="w-full font-sans">
      {/* TOP SECTION: PAGE HEADER */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-[28px] font-bold text-slate-900 tracking-tight">
            TrafficGuard Overview 👋
          </h1>
          <p className="text-slate-400 text-sm mt-0.5">
            Here's what's happening across your camera network today.
          </p>
        </div>

        {/* Date Filter Mock */}
        <div className="flex items-center gap-2 bg-white border border-slate-200/80 px-4 py-2.5 rounded-xl shadow-sm text-slate-600 font-medium text-sm w-full sm:w-auto cursor-pointer hover:bg-slate-50 transition">
          <Calendar size={16} className="text-purple-500 shrink-0" />
          <span>Today: {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
        </div>
      </div>

      {/* METRICS SUMMARY CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        {[
          {
            title: "Total Videos",
            value: "15",
            change: "+2 this week",
            icon: <Video size={22} />,
            color: "bg-purple-50 text-purple-600 border-purple-100/50",
          },
          {
            title: "Detected Violations",
            value: totalViolations.toString(),
            change: "+12% this month",
            icon: <AlertTriangle size={22} />,
            color: "bg-blue-50 text-blue-600 border-blue-100/50",
          },
          {
            title: "Vehicles Analyzed",
            value: "2,350",
            change: "+5.2% this month",
            icon: <Car size={22} />,
            color: "bg-emerald-50 text-emerald-600 border-emerald-100/50",
          },
          {
            title: "Violation Rate",
            value: "5.45%",
            change: "-0.5% this month",
            icon: <TrendingUp size={22} />,
            color: "bg-orange-50 text-orange-600 border-orange-100/50",
          },
        ].map((card) => (
          <div
            key={card.title}
            className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm flex items-start justify-between transition hover:shadow-md"
          >
            <div>
              <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider">
                {card.title}
              </p>
              <h2 className="text-[26px] font-extrabold text-slate-900 mt-1.5 tracking-tight">
                {card.value}
              </h2>
              <p className="text-emerald-500 text-xs font-semibold mt-1 flex items-center gap-0.5">
                {card.change}
              </p>
            </div>
            <div className={`p-3.5 rounded-xl border ${card.color}`}>
              {card.icon}
            </div>
          </div>
        ))}
      </div>

      {/* HIGH-PERFORMANCE DATA VISUALIZATION GRAPH GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
        
        {/* INTERACTIVE UPLOADER MODULE */}
        <div className="lg:col-span-8 bg-white rounded-2xl p-6 border border-slate-100 shadow-sm flex flex-col justify-between min-h-[420px]">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Upload & Analyze Video
              </h2>
              <p className="text-slate-400 text-xs mt-0.5">
                Submit local dashcam or traffic footage for processing
              </p>
            </div>
            <button className="bg-slate-50 border border-slate-200/80 hover:bg-slate-100 text-slate-700 font-semibold text-xs px-3.5 py-2 rounded-xl transition">
              History
            </button>
          </div>
          
          <div 
            className={`flex-1 w-full border-2 border-dashed rounded-xl p-10 flex flex-col items-center justify-center transition-colors ${
              isDragging ? "border-blue-500 bg-blue-50" : "border-gray-300 empty-state-dashed cursor-pointer"
            }`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => !selectedFile && fileInputRef.current?.click()}
          >
            <input 
              type="file"
              accept="video/mp4,video/avi,video/quicktime"
              className="hidden"
              ref={fileInputRef}
              onChange={handleFileChange}
            />

            {selectedFile ? (
              <div className="text-center w-full">
                <div className="mx-auto w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-4">
                  <Video size={32} />
                </div>
                <p className="text-slate-800 font-semibold text-lg truncate max-w-md mx-auto">{selectedFile.name}</p>
                <p className="text-slate-500 text-sm mb-6">{(selectedFile.size / (1024 * 1024)).toFixed(2)} MB</p>
                
                <div className="flex items-center justify-center gap-4">
                  <button onClick={(e) => { e.stopPropagation(); setSelectedFile(null); }} className="px-4 py-2 text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg font-medium transition flex items-center gap-2">
                    <X size={18} /> Cancel
                  </button>
                  <button onClick={(e) => { e.stopPropagation(); console.log("Ready to upload:", selectedFile); }} className="px-6 py-2 bg-blue-600 text-white hover:bg-blue-700 rounded-lg font-medium transition shadow-sm flex items-center gap-2">
                    <Upload size={18} /> Analyze Video
                  </button>
                </div>
              </div>
            ) : (
              <>
                <svg className={`w-12 h-12 mb-3 transition-colors ${isDragging ? "text-blue-500" : "text-gray-400"}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"></path>
                </svg>
                <p className="text-slate-700 font-medium">Drag & drop your video file here</p>
                <p className="text-slate-400 text-sm my-2">or</p>
                <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition shadow-sm font-medium" onClick={(e) => { e.preventDefault(); fileInputRef.current?.click(); }}>Browse Files</button>
                <p className="text-xs text-slate-400 mt-4">Supported formats: MP4, AVI, MOV | Max size: 2GB</p>
              </>
            )}
          </div>
          
        </div>

        {/* DOUGHNUT PIE CHART: VIOLATION BREAKDOWN */}
        <div className="lg:col-span-4 bg-white rounded-2xl p-6 border border-slate-100 shadow-sm flex flex-col justify-between min-h-[420px]">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Violations Overview
            </h2>
            <p className="text-slate-400 text-xs mt-0.5">
              Distribution by violation types
            </p>
          </div>

          <div className="flex-1 w-full h-[220px] relative my-2">
            <ResponsiveContainer width="100%" height="100%" minWidth={1} minHeight={1}>
              <PieChart>
                <Pie
                  data={violationDistributionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={65}
                  outerRadius={85}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {violationDistributionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`${value} Incidents`]} />
              </PieChart>
            </ResponsiveContainer>

            {/* Absoluted Core Total Aggregate Visual Node */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none transform translate-y-[-4px]">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Total
              </span>
              <span className="text-2xl font-black text-slate-800">
                {totalViolations}
              </span>
            </div>
          </div>

          {/* Micro-Badges Component List Grid Layout */}
          <div className="grid grid-cols-2 gap-2 text-xs font-semibold text-slate-600 mt-2">
            {violationDistributionData.map((item) => (
              <div key={item.name} className="flex items-center gap-2 border border-slate-50 p-2 rounded-xl bg-slate-50/50">
                <span className="w-2.5 h-2.5 rounded-full block shrink-0" style={{ backgroundColor: item.color }} />
                <span className="truncate">{item.name} ({item.value})</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* LOWER DATA MATRIX SECTION GRID CONTAINER */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* LEFT AREA PANEL: TOP CAMERAS/SOURCES */}
        <div className="lg:col-span-4 bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold text-slate-900">
              Top Detection Sources
            </h2>
            <button onClick={() => navigate("/analytics")} className="text-purple-600 hover:text-purple-700 font-bold text-xs transition">
              View All
            </button>
          </div>

          <div className="overflow-hidden rounded-xl border border-slate-100">
            <table className="w-full text-left text-xs border-collapse">
              <thead className="bg-slate-50 font-semibold text-slate-400 uppercase tracking-wider border-b border-slate-100">
                <tr>
                  <th className="p-3 pl-4">Source</th>
                  <th className="p-3 text-right pr-4">Violations</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700 font-medium">
                {topCameras.map((cam) => (
                  <tr key={cam.name} className="hover:bg-slate-50/40 transition-colors">
                    <td className="p-3 pl-4">
                      <div className="flex flex-col">
                        <span className="font-semibold text-slate-900">{cam.name}</span>
                        <span className="text-slate-400 flex items-center gap-1 mt-0.5"><MapPin size={10}/> {cam.location}</span>
                      </div>
                    </td>
                    <td className="p-3 text-right pr-4 text-slate-900 font-bold">{cam.count}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* CENTER AREA PANEL: RECENT DETECTIONS */}
        <div className="lg:col-span-5 bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold text-slate-900">
              Recent Detections
            </h2>
            <button onClick={() => navigate("/violations")} className="text-purple-600 hover:text-purple-700 font-bold text-xs transition">
              View All
            </button>
          </div>

          <div className="overflow-hidden rounded-xl border border-slate-100">
            <table className="w-full text-left text-xs border-collapse">
              <thead className="bg-slate-50 font-semibold text-slate-400 uppercase tracking-wider border-b border-slate-100">
                <tr>
                  <th className="p-3.5 pl-4">Incident ID</th>
                  <th className="p-3.5">Type & Source</th>
                  <th className="p-3.5 text-right pr-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700 font-medium">
                {recentDetections.map((order) => (
                  <tr key={order.id} className="hover:bg-slate-50/40 transition-colors">
                    <td className="p-3.5 pl-4 font-bold text-purple-600">{order.id}</td>
                    <td className="p-3.5 flex flex-col">
                      <span className="text-slate-900 font-bold">{order.amount}</span>
                      <span className="text-slate-400">{order.source}</span>
                    </td>
                    <td className="p-3.5 text-right pr-4">
                      <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full inline-block ${
                        order.status === "Verified" ? "bg-emerald-50 text-emerald-600" : "bg-amber-50 text-amber-600"
                      }`}>
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* RIGHT AREA PANEL: LIVE OPERATIONAL ACTION REMINDERS BLOCK */}
        <div className="lg:col-span-3 bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
          <h2 className="text-base font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Layers size={18} className="text-purple-500" /> System Reminders
          </h2>

          <div className="space-y-2.5">
            {[
              {
                label: "Pending Reviews",
                icon: <Clock size={15} />,
                color: "bg-amber-50 text-amber-600 border-amber-100",
                action: () => navigate("/violations"),
                count: pendingReviewsCount > 0 ? pendingReviewsCount : null,
              },
              {
                label: "Storage Capacity",
                icon: <HardDrive size={15} />,
                color: "bg-blue-50 text-blue-600 border-blue-100",
                action: () => navigate("/settings"),
                count: "42%", 
              },
              {
                label: "Generate Report",
                icon: <FileText size={15} />,
                color: "bg-purple-50 text-purple-600 border-purple-100",
                action: () => navigate("/reports"),
              },
              {
                label: "Analysis Engine",
                icon: <Activity size={15} />,
                color: "bg-emerald-50 text-emerald-600 border-emerald-100",
                action: () => navigate("/settings"),
                count: "ONLINE",
              },
            ].map((reminder) => (
              <button
                key={reminder.label}
                onClick={reminder.action}
                className="w-full bg-white border border-slate-200/60 hover:border-slate-300 rounded-xl p-3 flex items-center justify-between text-xs font-semibold text-slate-700 transition hover:bg-slate-50/50 group"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className={`p-2 rounded-lg border ${reminder.color}`}>{reminder.icon}</div>
                  <span className="truncate">{reminder.label}</span>
                </div>
                <div className="flex items-center gap-2">
                  {reminder.count && (
                    <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md font-bold text-[10px]">{reminder.count}</span>
                  )}
                  <ChevronRight size={14} className="text-slate-400 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;