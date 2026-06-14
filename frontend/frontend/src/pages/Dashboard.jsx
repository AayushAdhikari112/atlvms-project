import React, { useState, useRef } from 'react';
import { 
  Calendar, User, ChevronDown, UploadCloud, Info, CheckCircle2, 
  Circle, Play, Eye, Video, AlertTriangle, Car, TrendingUp
} from "lucide-react";
import { 
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid
} from "recharts";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();
  const [selectedFile, setSelectedFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);

  // --- MOCK DATA ---
  const violationDistributionData = [
    { name: "Red Light Jump", value: 56, color: "#ef4444" },
    { name: "No Helmet", value: 28, color: "#f59e0b" },
    { name: "Wrong Lane", value: 22, color: "#3b82f6" },
    { name: "Without Seatbelt", value: 12, color: "#22c55e" },
    { name: "Others", value: 10, color: "#64748b" },
  ];

  const lineChartData = [
    { name: '18 May', val: 10 }, { name: '19 May', val: 18 }, { name: '20 May', val: 15 },
    { name: '21 May', val: 28 }, { name: '22 May', val: 20 }, { name: '23 May', val: 25 }, { name: '24 May', val: 18 }
  ];

  const barChartData = [
    { hour: '0', val: 5 }, { hour: '4', val: 12 }, { hour: '8', val: 24 }, 
    { hour: '12', val: 18 }, { hour: '16', val: 32 }, { hour: '20', val: 15 }, { hour: '24', val: 8 }
  ];

  // --- HANDLERS ---
  const handleDragOver = (e) => { e.preventDefault(); setIsDragging(true); };
  const handleDragLeave = () => { setIsDragging(false); };
  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('video/')) setSelectedFile(file);
  };

  return (
    <div className="w-full font-sans text-slate-800 bg-[#f8fafc] min-h-screen">
      
      {/* --- HEADER --- */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Video Analysis Dashboard</h1>
          <p className="text-slate-500 text-sm mt-1">Upload pre-recorded traffic videos and detect violations automatically</p>
        </div>
        
        <div className="flex items-center gap-4">
          {/* Date Pill */}
          <div className="flex items-center gap-3 bg-white border border-slate-200 px-4 py-2 rounded-xl shadow-sm">
            <Calendar size={18} className="text-slate-400" />
            <div>
              <p className="text-xs font-bold text-slate-700">24 May 2025</p>
              <p className="text-[10px] text-slate-500">Saturday, 10:30 AM</p>
            </div>
          </div>
          {/* User Profile Pill */}
          <div className="flex items-center gap-3 bg-white border border-slate-200 px-4 py-2 rounded-xl shadow-sm cursor-pointer hover:bg-slate-50">
            <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center text-slate-500">
              <User size={16} />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-700">Admin</p>
              <p className="text-[10px] text-slate-500">Administrator</p>
            </div>
            <ChevronDown size={14} className="text-slate-400 ml-2" />
          </div>
        </div>
      </div>

      {/* --- MAIN GRID LAYOUT --- */}
      <div className="flex flex-col xl:flex-row gap-6">
        
        {/* ================= LEFT COLUMN (OPERATIONS) ================= */}
        <div className="flex-1 space-y-6">
          
          {/* TOP ROW: Upload & Progress */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Upload Module */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col">
              <h2 className="text-sm font-bold text-slate-800 mb-4">Upload & Analyze Video</h2>
              
              <div 
                className={`flex-1 border-2 border-dashed rounded-xl p-6 flex flex-col items-center justify-center text-center transition-colors ${
                  isDragging ? "border-blue-500 bg-blue-50" : "border-slate-300 hover:border-slate-400 bg-slate-50/50"
                }`}
                onDragOver={handleDragOver} onDragLeave={handleDragLeave} onDrop={handleDrop}
              >
                <input type="file" accept="video/*" className="hidden" ref={fileInputRef} onChange={(e) => setSelectedFile(e.target.files[0])} />
                <UploadCloud size={36} className="text-slate-400 mb-3" />
                <p className="text-sm font-medium text-slate-700 mb-1">Drag & drop your video file here</p>
                <p className="text-xs text-slate-400 mb-4">or</p>
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold py-2 px-6 rounded-lg transition"
                >
                  Browse Files
                </button>
                <p className="text-[10px] text-slate-400 mt-6">Supported formats: MP4, AVI, MOV &nbsp;|&nbsp; Max size: 2GB</p>
              </div>

              <div className="mt-4 bg-blue-50/80 border border-blue-100 rounded-lg p-3 flex items-start gap-2.5">
                <div className="bg-blue-500 text-white rounded-full p-0.5 mt-0.5 shrink-0"><Info size={12} /></div>
                <p className="text-xs text-blue-800 leading-relaxed">Once analysis is complete, violations will be listed with timestamps and evidence frames.</p>
              </div>
            </div>

            {/* Analysis Progress */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
              <h2 className="text-sm font-bold text-slate-800 mb-4">Analysis Progress</h2>
              
              <p className="text-sm font-semibold text-slate-700 mb-2">traffic_video_01.mp4</p>
              <div className="flex items-center gap-3 mb-6">
                <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-600 rounded-full w-[75%]"></div>
                </div>
                <span className="text-xs font-bold text-slate-700">75%</span>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center text-sm">
                  <div className="flex items-center gap-2 text-emerald-600 font-medium">
                    <CheckCircle2 size={16} /> Video Upload
                  </div>
                  <span className="text-emerald-600 text-xs">Completed</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <div className="flex items-center gap-2 text-emerald-600 font-medium">
                    <CheckCircle2 size={16} /> Frame Extraction
                  </div>
                  <span className="text-emerald-600 text-xs">Completed</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <div className="flex items-center gap-2 text-blue-600 font-medium">
                    <Circle size={16} className="animate-pulse" /> AI Analysis
                  </div>
                  <span className="text-blue-600 text-xs font-semibold">In Progress</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <div className="flex items-center gap-2 text-slate-400">
                    <div className="w-4 h-4 border-2 border-slate-300 rounded block" /> Generating Results
                  </div>
                  <span className="text-slate-400 text-xs">Pending</span>
                </div>
              </div>
            </div>
          </div>

          {/* MIDDLE ROW: Recent Analyzed Videos Table */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-5 border-b border-slate-100">
              <h2 className="text-sm font-bold text-slate-800">Recent Analyzed Videos</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead className="bg-slate-50 text-slate-500 border-b border-slate-100">
                  <tr>
                    <th className="p-4 font-medium">Video Name</th>
                    <th className="p-4 font-medium">Uploaded On</th>
                    <th className="p-4 font-medium">Duration</th>
                    <th className="p-4 font-medium">Violations</th>
                    <th className="p-4 font-medium">Status</th>
                    <th className="p-4 font-medium text-center">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {[
                    { name: "traffic_video_01.mp4", date: "24 May 2025, 10:15 AM", dur: "00:10:24", viol: 12, stat: "In Progress", color: "text-blue-600" },
                    { name: "city_traffic_road.mp4", date: "24 May 2025, 09:45 AM", dur: "00:08:30", viol: 18, stat: "Completed", color: "text-emerald-600" },
                    { name: "highway_footage.mp4", date: "23 May 2025, 06:30 PM", dur: "00:15:12", viol: 25, stat: "Completed", color: "text-emerald-600" },
                    { name: "intersection_cam.mp4", date: "23 May 2025, 04:20 PM", dur: "00:07:45", viol: 8, stat: "Completed", color: "text-emerald-600" },
                    { name: "evening_traffic.mp4", date: "22 May 2025, 08:10 PM", dur: "00:12:05", viol: 15, stat: "Completed", color: "text-emerald-600" },
                  ].map((row, i) => (
                    <tr key={i} className="hover:bg-slate-50/50">
                      <td className="p-4 flex items-center gap-3">
                        <div className="w-10 h-7 bg-slate-800 rounded flex items-center justify-center relative overflow-hidden">
                          <Play size={12} className="text-white relative z-10" fill="currentColor" />
                        </div>
                        <span className="font-medium">{row.name}</span>
                      </td>
                      <td className="p-4">{row.date}</td>
                      <td className="p-4">{row.dur}</td>
                      <td className="p-4 text-red-500 font-bold">{row.viol}</td>
                      <td className="p-4">
                        <div className={`flex items-center gap-1.5 ${row.color}`}>
                          {row.stat === "In Progress" ? <Circle size={12} className="animate-pulse"/> : <CheckCircle2 size={12}/>}
                          <span className="font-medium">{row.stat}</span>
                        </div>
                      </td>
                      <td className="p-4 text-center">
                        <button className="text-slate-400 hover:text-slate-600 transition p-1 border border-slate-200 rounded-md bg-white">
                          <Eye size={14} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="p-3 bg-slate-50 border-t border-slate-100 flex justify-center">
              <button className="text-blue-600 text-xs font-bold border border-blue-200 bg-white hover:bg-blue-50 px-6 py-1.5 rounded-full transition">
                View All Videos
              </button>
            </div>
          </div>

          {/* BOTTOM ROW: Analytics Charts */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
              <h2 className="text-xs font-bold text-slate-800 mb-4">Violations Over Time</h2>
              <div className="h-[120px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={lineChartData}>
                    <Line type="monotone" dataKey="val" stroke="#3b82f6" strokeWidth={2} dot={{r:3, fill:"#3b82f6"}} />
                    <YAxis hide domain={['dataMin - 5', 'dataMax + 5']} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <div className="flex justify-between text-[9px] text-slate-400 font-medium px-2">
                <span>18 May</span><span>19 May</span><span>20 May</span><span>21 May</span><span>22 May</span><span>23 May</span><span>24 May</span>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
              <h2 className="text-xs font-bold text-slate-800 mb-4">Violations by Hour</h2>
              <div className="h-[120px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={barChartData}>
                    <Bar dataKey="val" fill="#3b82f6" radius={[2, 2, 0, 0]} />
                    <YAxis hide />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="flex justify-between text-[9px] text-slate-400 font-medium px-2">
                <span>0</span><span>4</span><span>8</span><span>12</span><span>16</span><span>20</span><span>24</span>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col items-center justify-center">
              <h2 className="text-xs font-bold text-slate-800 mb-2 w-full text-left">Detection Accuracy</h2>
              <div className="relative w-28 h-28 mt-2">
                {/* Visual Fake Radial Progress */}
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="40" fill="none" stroke="#f1f5f9" strokeWidth="12" />
                  <circle cx="50" cy="50" r="40" fill="none" stroke="#1d4ed8" strokeWidth="12" strokeDasharray="251.2" strokeDashoffset="13" className="drop-shadow-md" />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-lg font-black text-slate-800">94.6%</span>
                  <span className="text-[9px] text-slate-500 font-medium">Average</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* ================= RIGHT COLUMN (SUMMARIES) ================= */}
        <div className="w-full xl:w-[340px] flex flex-col gap-6 shrink-0">
          
          {/* Summary 2x2 Grid */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <h2 className="text-sm font-bold text-slate-800 mb-4 flex items-center gap-1">Summary <span className="text-slate-400 font-normal text-xs">(All Videos)</span></h2>
            <div className="grid grid-cols-2 gap-3">
              <div className="border border-slate-100 bg-slate-50/50 rounded-xl p-4 flex flex-col items-center text-center">
                <div className="bg-blue-100 text-blue-600 p-2 rounded-full mb-2"><Video size={16}/></div>
                <p className="text-[10px] text-slate-500 uppercase tracking-wide font-semibold">Total Videos</p>
                <p className="text-xl font-black text-slate-800 my-0.5">15</p>
                <p className="text-[10px] text-slate-400">Analyzed</p>
              </div>
              <div className="border border-red-50 bg-red-50/30 rounded-xl p-4 flex flex-col items-center text-center">
                <div className="bg-red-100 text-red-500 p-2 rounded-full mb-2"><AlertTriangle size={16}/></div>
                <p className="text-[10px] text-slate-500 uppercase tracking-wide font-semibold">Total Violations</p>
                <p className="text-xl font-black text-slate-800 my-0.5">128</p>
                <p className="text-[10px] text-slate-400">Detected</p>
              </div>
              <div className="border border-amber-50 bg-amber-50/30 rounded-xl p-4 flex flex-col items-center text-center">
                <div className="bg-amber-100 text-amber-500 p-2 rounded-full mb-2"><Car size={16}/></div>
                <p className="text-[10px] text-slate-500 uppercase tracking-wide font-semibold">Vehicles Detected</p>
                <p className="text-xl font-black text-slate-800 my-0.5">2,350</p>
                <p className="text-[10px] text-slate-400">Total</p>
              </div>
              <div className="border border-emerald-50 bg-emerald-50/30 rounded-xl p-4 flex flex-col items-center text-center">
                <div className="bg-emerald-100 text-emerald-500 p-2 rounded-full mb-2"><TrendingUp size={16}/></div>
                <p className="text-[10px] text-slate-500 uppercase tracking-wide font-semibold">Violation Rate</p>
                <p className="text-xl font-black text-slate-800 my-0.5">5.45%</p>
                <p className="text-[10px] text-slate-400">Of Vehicles</p>
              </div>
            </div>
          </div>

          {/* Donut Chart Box */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col">
            <h2 className="text-sm font-bold text-slate-800 mb-4">Violation Type Distribution</h2>
            <div className="flex items-center justify-between gap-4">
              <div className="w-[140px] h-[140px] relative shrink-0">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={violationDistributionData} cx="50%" cy="50%" innerRadius={45} outerRadius={65} paddingAngle={2} dataKey="value" stroke="none">
                      {violationDistributionData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="text-xl font-black text-slate-800 leading-none">128</span>
                  <span className="text-[10px] font-semibold text-slate-400 mt-1">Total</span>
                </div>
              </div>
              
              <div className="flex-1 space-y-2.5">
                {violationDistributionData.map((item) => (
                  <div key={item.name} className="flex justify-between items-center text-xs">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                      <span className="text-slate-600 font-medium truncate max-w-[85px]">{item.name}</span>
                    </div>
                    <span className="text-slate-400">{item.value} <span className="text-[9px]">({((item.value/128)*100).toFixed(1)}%)</span></span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Violations Vertical List */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex-1">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-sm font-bold text-slate-800">Recent Violations</h2>
              <button className="text-blue-600 text-xs font-bold hover:underline">View All</button>
            </div>
            
            <div className="space-y-4">
              {[
                { type: "Red Light Jump", date: "24 May 2025, 10:12 AM", video: "traffic_video_01.mp4", plate: "DL8CAXXXXX", color: "bg-red-500" },
                { type: "No Helmet", date: "24 May 2025, 10:11 AM", video: "traffic_video_01.mp4", plate: "DL6SAXXXXX", color: "bg-amber-500" },
                { type: "Wrong Lane", date: "24 May 2025, 10:08 AM", video: "city_traffic_road.mp4", plate: "DL1ZAXXXXX", color: "bg-blue-500" },
                { type: "Without Seatbelt", date: "24 May 2025, 10:05 AM", video: "city_traffic_road.mp4", plate: "DL8CAMXXXX", color: "bg-emerald-500" },
              ].map((v, i) => (
                <div key={i} className="flex items-center gap-3 group cursor-pointer">
                  <div className="w-14 h-10 bg-slate-200 rounded object-cover overflow-hidden relative shrink-0">
                    <img src={`https://api.dicebear.com/7.x/shapes/svg?seed=${i}&backgroundColor=e2e8f0`} alt="thumb" className="w-full h-full opacity-50 grayscale" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className={`w-1.5 h-1.5 rounded-full ${v.color}`} />
                      <p className="text-xs font-bold text-slate-800 truncate">{v.type}</p>
                    </div>
                    <p className="text-[10px] text-slate-500 mt-0.5">{v.date}</p>
                    <p className="text-[9px] text-slate-400 truncate">Video: {v.video}</p>
                  </div>
                  <div className="border border-slate-200 px-2 py-1 rounded text-[10px] font-mono font-bold text-slate-600 shrink-0">
                    {v.plate}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Dashboard;