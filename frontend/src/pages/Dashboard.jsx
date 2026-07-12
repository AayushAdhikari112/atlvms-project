import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Upload,
  Video,
  AlertTriangle,
  Car,
  CheckCircle,
  Clock,
  MoreVertical,
  PlayCircle,
  TrendingUp,
  Activity,
  ArrowUpRight
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import '../styles/Dashboard.css';

const areaData = [
  { name: 'Mon', violations: 120, vehicles: 2400 },
  { name: 'Tue', violations: 180, vehicles: 1398 },
  { name: 'Wed', violations: 150, vehicles: 9800 },
  { name: 'Thu', violations: 278, vehicles: 3908 },
  { name: 'Fri', violations: 189, vehicles: 4800 },
  { name: 'Sat', violations: 239, vehicles: 3800 },
  { name: 'Sun', violations: 349, vehicles: 4300 },
];

const pieData = [
  { name: 'Speeding', value: 400 },
  { name: 'Red Light', value: 300 },
  { name: 'No Helmet', value: 300 },
  { name: 'Wrong Lane', value: 200 },
];

const COLORS = ['#3b82f6', '#ef4444', '#f59e0b', '#10b981'];

const Dashboard = () => {
  const [isDragging, setIsDragging] = useState(false);
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const handleFileUpload = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      alert(`File selected: ${e.target.files[0].name}. Redirecting to upload page...`);
      navigate('/upload-video');
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      alert(`Dropped file: ${e.dataTransfer.files[0].name}. Redirecting to upload page...`);
      navigate('/upload-video');
    }
  };

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight dashboard-title">
            Video Analysis Dashboard
          </h1>
          <p className="text-slate-500 mt-2 text-sm font-medium">
            Monitor system performance, recent uploads, and detected violations in real-time.
          </p>
        </div>
        <div className="mt-4 md:mt-0 flex space-x-3">
          <button 
            onClick={() => navigate('/video-library')}
            className="px-4 py-2 bg-white border border-slate-200 text-slate-700 text-sm font-semibold rounded-lg shadow-sm hover:bg-slate-50 transition-colors flex items-center gap-2 cursor-pointer"
          >
            <Clock size={18} />
            History
          </button>
          <button 
            onClick={() => navigate('/upload-video')}
            className="px-4 py-2 bg-indigo-600 text-white text-sm font-semibold rounded-lg shadow-md shadow-indigo-200 hover:bg-indigo-700 transition-all flex items-center gap-2 cursor-pointer"
          >
            <Upload size={18} />
            New Upload
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Videos Processed" value="15" icon={Video} color="text-indigo-600" bg="bg-indigo-50" trend="+2 new this week" trendIcon={ArrowUpRight} trendColor="text-indigo-600" onClick={() => navigate('/video-library')} />
        <StatCard title="Violations Detected" value="128" icon={AlertTriangle} color="text-rose-600" bg="bg-rose-50" trend="+14% vs last week" trendIcon={TrendingUp} trendColor="text-rose-600" onClick={() => navigate('/violations')} />
        <StatCard title="Vehicles Tracked" value="2,350" icon={Car} color="text-amber-600" bg="bg-amber-50" trend="Live tracking active" trendIcon={Activity} trendColor="text-amber-600" onClick={() => navigate('/analytics')} />
        <StatCard title="System Accuracy" value="98.4%" icon={CheckCircle} color="text-emerald-600" bg="bg-emerald-50" trend="Operating optimally" trendIcon={CheckCircle} trendColor="text-emerald-600" onClick={() => navigate('/reports')} />
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

        {/* Quick Upload Banner */}
        <div 
          className={`col-span-1 xl:col-span-3 bg-white rounded-2xl border border-slate-200 p-1.5 shadow-sm transition-all duration-200 ${isDragging ? 'ring-2 ring-indigo-400 bg-indigo-50/50' : ''}`}
          onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
        >
          <div className="border-2 border-dashed border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-50/50 hover:bg-slate-50 transition-colors cursor-pointer" onClick={() => fileInputRef.current?.click()}>
            <div className="flex items-center gap-4">
              <div className="h-10 w-10 bg-white rounded-full shadow-sm flex items-center justify-center text-indigo-500 border border-slate-100">
                <Upload size={18} />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-800">Quick Upload</h3>
                <p className="text-xs text-slate-500 font-medium">Drag & drop a video file here, or click to browse (Max 500MB)</p>
              </div>
            </div>
            <button 
              onClick={(e) => { e.stopPropagation(); fileInputRef.current?.click(); }}
              className="bg-white border border-slate-200 px-4 py-2 rounded-lg text-sm font-semibold text-slate-700 shadow-sm hover:border-indigo-300 hover:text-indigo-700 transition-colors w-full sm:w-auto cursor-pointer"
            >
              Browse Files
            </button>
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              accept="video/*" 
              onChange={handleFileUpload}
            />
          </div>
        </div>

        {/* Left Column (Span 2) */}
        <div className="xl:col-span-2 space-y-6">

          {/* Activity Chart */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 lg:p-6 animate-fade-in-up delay-100 hover-lift">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-lg font-bold text-slate-800">Violation Trends</h2>
                <p className="text-xs text-slate-500 mt-0.5 font-medium">Weekly breakdown of detected incidents</p>
              </div>
              <button onClick={() => navigate('/analytics')} className="p-1.5 text-slate-400 hover:text-slate-600 rounded-md hover:bg-slate-50 transition-colors cursor-pointer">
                <MoreVertical size={18} />
              </button>
            </div>
            <div className="h-64 w-full mt-2">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={areaData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorViolations" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ef4444" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} />
                  <RechartsTooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)' }}
                  />
                  <Area type="monotone" dataKey="violations" stroke="#ef4444" strokeWidth={3} fillOpacity={1} fill="url(#colorViolations)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
          
          {/* Recent Videos Table */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden animate-fade-in-up delay-200 hover-lift">
            <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-white">
              <h2 className="text-lg font-bold text-slate-800">Recent Analysis</h2>
              <button 
                onClick={() => navigate('/video-library')}
                className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 bg-indigo-50 px-3 py-1.5 rounded-md transition-colors cursor-pointer"
              >
                View All
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100 text-[11px] uppercase tracking-wider text-slate-500 font-semibold">
                    <th className="px-5 py-3">Video Name</th>
                    <th className="px-5 py-3">Date</th>
                    <th className="px-5 py-3">Status</th>
                    <th className="px-5 py-3 text-center">Violations</th>
                    <th className="px-5 py-3"></th>
                  </tr>
                </thead>
                <tbody>
                  <TableRow name="cam_01_main_st.mp4" date="Today, 10:23 AM" status="Completed" count="12" navigate={navigate} />
                  <TableRow name="highway_north_44.avi" date="Yesterday, 14:05" status="Processing" count="-" navigate={navigate} />
                  <TableRow name="intersection_b.mp4" date="Oct 12, 09:15 AM" status="Completed" count="45" navigate={navigate} />
                  <TableRow name="cam_04_evening.mov" date="Oct 11, 18:30 PM" status="Completed" count="8" navigate={navigate} />
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Column (Span 1) */}
        <div className="space-y-6">
          
          {/* Pie Chart */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 lg:p-6 cursor-pointer" onClick={() => navigate('/analytics')}>
            <h2 className="text-lg font-bold text-slate-800">Violation Breakdown</h2>
            <p className="text-xs text-slate-500 mt-0.5 font-medium mb-6">Distribution by category</p>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={70}
                    outerRadius={90}
                    paddingAngle={5}
                    dataKey="value"
                    stroke="none"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <RechartsTooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} 
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-y-4 gap-x-2 mt-4">
              {pieData.map((item, i) => (
                <div key={item.name} className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full shadow-sm" style={{ backgroundColor: COLORS[i] }}></div>
                  <span className="text-xs font-semibold text-slate-600">{item.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Activity Feed */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 lg:p-6 recent-activity-container flex flex-col flex-1 min-h-[300px]">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-bold text-slate-800">Live Alerts</h2>
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
            </div>
            <div className="space-y-0 flex-1">
              <FeedItem type="Speeding" time="2 min ago" cam="Camera 01" dotColor="bg-rose-500" />
              <FeedItem type="Red Light" time="15 min ago" cam="Intersection 4" dotColor="bg-orange-500" />
              <FeedItem type="No Helmet" time="1 hour ago" cam="Main St" dotColor="bg-amber-500" />
              <FeedItem type="Wrong Lane" time="2 hours ago" cam="Highway 9" dotColor="bg-blue-500" />
              <FeedItem type="Speeding" time="3 hours ago" cam="Camera 02" dotColor="bg-rose-500" />
            </div>
            <button 
              onClick={() => navigate('/violations')}
              className="w-full mt-4 py-2.5 rounded-lg border border-slate-200 bg-white text-slate-600 text-sm font-semibold shadow-sm hover:bg-slate-50 transition-colors cursor-pointer"
            >
              Open Feed Viewer
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

// Helper Components
const StatCard = ({ title, value, icon: Icon, color, bg, trend, trendIcon: TrendIcon, trendColor, onClick }) => (
  <div onClick={onClick} className="bg-white rounded-2xl p-6 border border-slate-200 relative overflow-hidden group stat-card-custom hover-lift cursor-pointer">
    <div className="flex justify-between items-start mb-4 relative z-10">
      <div className={`p-3 rounded-xl ${bg} ${color}`}>
        <Icon size={22} strokeWidth={2.5} />
      </div>
      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 bg-slate-50 px-2.5 py-1 rounded-md border border-slate-100/50">Today</span>
    </div>
    <div className="relative z-10">
      <h3 className="text-3xl font-extrabold text-slate-800 tracking-tight mb-1">{value}</h3>
      <p className="text-slate-500 font-semibold text-sm">{title}</p>
    </div>
    <div className="mt-5 pt-4 border-t border-slate-100 relative z-10 flex items-center gap-2">
      {TrendIcon && <TrendIcon size={16} className={trendColor} strokeWidth={2.5} />}
      <p className={`text-xs font-bold ${trendColor || 'text-slate-500'}`}>{trend}</p>
    </div>
    <div className={`absolute -right-6 -bottom-6 opacity-5 icon-pulse transition-transform duration-500 ${color} z-0`}>
      <Icon size={120} />
    </div>
  </div>
);

const TableRow = ({ name, date, status, count, navigate }) => (
  <tr className="border-b border-slate-100 last:border-0 hover:bg-slate-50/50 transition-colors group text-sm cursor-pointer" onClick={() => navigate('/video-library')}>
    <td className="px-5 py-3.5">
      <div className="flex items-center gap-3">
        <div className="p-1.5 bg-indigo-50 text-indigo-600 rounded-md group-hover:bg-indigo-100 transition-colors">
          <PlayCircle size={18} />
        </div>
        <span className="font-semibold text-slate-800">{name}</span>
      </div>
    </td>
    <td className="px-5 py-3.5 text-slate-500 font-medium">{date}</td>
    <td className="px-5 py-3.5">
      <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider flex w-fit items-center gap-1.5 ${
        status === 'Completed' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' : 'bg-amber-50 text-amber-700 border border-amber-100'
      }`}>
        <span className={`w-1.5 h-1.5 rounded-full ${status === 'Completed' ? 'bg-emerald-500' : 'bg-amber-500'}`}></span>
        {status}
      </span>
    </td>
    <td className="px-5 py-3.5 text-center">
      {status === 'Completed' ? (
        <span className="font-bold text-slate-700 bg-slate-100 border border-slate-200 px-2.5 py-0.5 rounded-md">{count}</span>
      ) : (
        <span className="text-slate-400">-</span>
      )}
    </td>
    <td className="px-5 py-3.5 text-right">
      <button 
        onClick={(e) => { e.stopPropagation(); navigate('/video-library'); }}
        className="p-1.5 text-slate-400 hover:text-indigo-600 rounded-md hover:bg-indigo-50 transition-colors cursor-pointer"
      >
        <MoreVertical size={16} />
      </button>
    </td>
  </tr>
);

const FeedItem = ({ type, time, cam, dotColor }) => (
  <div className="flex gap-3 items-start group cursor-pointer hover:bg-slate-50 p-2 rounded-lg transition-colors -mx-2">
    <div className="relative flex flex-col items-center">
      <div className={`w-2.5 h-2.5 rounded-full ${dotColor} ring-4 ring-white mt-1.5 mb-1.5 z-10`}></div>
      <div className="w-[2px] h-full bg-slate-100 absolute top-3 group-last:hidden"></div>
    </div>
    <div className="pb-3 w-full">
      <div className="flex justify-between items-start">
        <p className="font-semibold text-slate-800 text-sm">{type}</p>
        <span className="text-[11px] font-semibold text-slate-400 bg-slate-50 border border-slate-100 px-1.5 py-0.5 rounded text-right">{time}</span>
      </div>
      <div className="flex items-center gap-1 mt-0.5 text-xs font-medium text-slate-500">
        <span>{cam}</span>
      </div>
    </div>
  </div>
);

export default Dashboard;