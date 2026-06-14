import React from "react";
import { Upload } from "lucide-react";

const UploadVideo = () => {
  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold text-slate-800">Upload Video</h1>
        <p className="text-slate-500 text-sm mt-1">Submit new traffic footage for AI analysis</p>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-16 flex flex-col items-center justify-center border-dashed cursor-pointer hover:bg-slate-50 transition-colors group">
        <div className="w-24 h-24 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
          <Upload size={40} />
        </div>
        <h2 className="text-xl font-bold text-slate-800 mb-2">Drag & Drop Video Files</h2>
        <p className="text-slate-500 max-w-md mx-auto mb-6 text-center">Supports MP4, AVI, and MOV formats up to 2GB in size.</p>
        <button className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium shadow-sm hover:bg-blue-700 transition">
          Browse Computer
        </button>
      </div>
    </div>
  );
};

export default UploadVideo;