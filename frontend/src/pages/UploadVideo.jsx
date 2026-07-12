import React, { useState } from "react";
import { Upload, MapPin, Camera, CalendarDays, FileVideo } from "lucide-react";

const UploadVideo = () => {
  const [isDragging, setIsDragging] = useState(false);

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold text-slate-800 tracking-tight">Upload Video</h1>
        <p className="text-slate-500 mt-1">Submit new traffic footage and configure analysis metadata.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Drag & Drop Area */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-1.5 h-full min-h-[400px]">
            <div 
              className={`border-2 border-dashed rounded-[20px] h-full flex flex-col items-center justify-center transition-all duration-200 ${isDragging ? 'border-indigo-400 bg-indigo-50/50' : 'border-slate-200 bg-slate-50/50 hover:bg-slate-50'}`}
              onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(e) => { e.preventDefault(); setIsDragging(false); }}
            >
              <div className="h-24 w-24 bg-white rounded-full shadow-sm flex items-center justify-center mb-6 text-indigo-500 ring-4 ring-slate-50 group-hover:scale-110 transition-transform">
                <Upload size={36} />
              </div>
              <h2 className="text-2xl font-bold text-slate-800 mb-2">Drag & Drop Video Here</h2>
              <p className="text-slate-500 max-w-sm text-center mb-8">
                Supports MP4, AVI, and MOV formats up to 2GB in size. For best results, use 1080p resolution.
              </p>
              <button className="px-8 py-3 bg-indigo-600 text-white rounded-xl font-medium shadow-md shadow-indigo-200 hover:bg-indigo-700 transition">
                Browse Computer
              </button>
            </div>
          </div>
        </div>

        {/* Configuration Form */}
        <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-100 shadow-sm p-8">
          <h3 className="text-xl font-bold text-slate-800 mb-6">Video Metadata</h3>
          <form className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Video Title</label>
              <div className="relative">
                <FileVideo size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input type="text" placeholder="e.g., Highway 90 Evening Feed" className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Location Identifier</label>
              <div className="relative">
                <MapPin size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input type="text" placeholder="e.g., Intersection 4th & Main" className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Camera Source</label>
                <select className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 appearance-none">
                  <option>Select Camera...</option>
                  <option>CAM-01 (North)</option>
                  <option>CAM-02 (South)</option>
                  <option>Dashcam Array</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Date Recorded</label>
                <div className="relative">
                  <CalendarDays size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input type="date" className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-600" />
                </div>
              </div>
            </div>
            
            <div className="pt-6 mt-6 border-t border-slate-100">
              <button type="button" className="w-full py-3 bg-slate-100 text-slate-400 font-semibold rounded-xl cursor-not-allowed">
                Upload to Proceed
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default UploadVideo;