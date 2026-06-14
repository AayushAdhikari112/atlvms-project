import React from "react";
import { Save, Bell, Shield, Sliders } from "lucide-react";

const Settings = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Settings</h1>
          <p className="text-slate-500 text-sm mt-1">Configure system preferences and detection thresholds</p>
        </div>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium shadow-sm hover:bg-blue-700 transition flex items-center gap-2">
          <Save size={18} /> Save Changes
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sidebar Nav */}
        <div className="lg:col-span-1 space-y-2">
          <div className="p-4 bg-white rounded-xl border border-blue-100 shadow-sm flex items-center gap-3 cursor-pointer ring-1 ring-blue-500 text-blue-700 font-semibold"><Sliders size={20} /> Analysis Engine</div>
          <div className="p-4 rounded-xl border border-transparent hover:bg-slate-200 transition flex items-center gap-3 cursor-pointer text-slate-600 font-medium"><Bell size={20} /> Notifications</div>
          <div className="p-4 rounded-xl border border-transparent hover:bg-slate-200 transition flex items-center gap-3 cursor-pointer text-slate-600 font-medium"><Shield size={20} /> Security & Access</div>
        </div>

        {/* Main Settings Form */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <h2 className="text-lg font-semibold text-slate-800 border-b border-gray-100 pb-4 mb-6">Analysis Engine Configuration</h2>
          
          <div className="space-y-8">
            {/* Threshold Slider */}
            <div>
              <label className="flex items-center justify-between mb-2">
                <span className="font-medium text-slate-700">Detection Confidence Threshold</span>
                <span className="text-blue-600 font-bold">85%</span>
              </label>
              <p className="text-sm text-slate-500 mb-3">Minimum AI confidence required to flag a violation automatically.</p>
              <input type="range" min="50" max="100" defaultValue="85" className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600" />
            </div>

            {/* Modules */}
            <div className="pt-2">
              <label className="font-medium text-slate-700 block mb-3">Active Violation Models</label>
              <div className="space-y-3">
                <label className="flex items-center gap-3 p-4 border border-gray-100 rounded-lg hover:bg-slate-50 cursor-pointer transition">
                  <input type="checkbox" defaultChecked className="w-5 h-5 rounded text-blue-600 focus:ring-blue-500" />
                  <div className="flex-1"><div className="font-semibold text-slate-800">Speeding Detection</div><div className="text-xs text-slate-500">Monitors vehicle speed against posted limits.</div></div>
                </label>
                <label className="flex items-center gap-3 p-4 border border-gray-100 rounded-lg hover:bg-slate-50 cursor-pointer transition">
                  <input type="checkbox" defaultChecked className="w-5 h-5 rounded text-blue-600 focus:ring-blue-500" />
                  <div className="flex-1"><div className="font-semibold text-slate-800">Red Light Running</div><div className="text-xs text-slate-500">Detects vehicles crossing the line during red phases.</div></div>
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;