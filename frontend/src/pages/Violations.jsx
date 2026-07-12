import React from "react";
import { AlertTriangle, MapPin, Calendar, ChevronRight, Car, ShieldAlert, Camera } from "lucide-react";

const Violations = () => {
  const incidents = [
    { id: "V-8492", type: "Red Light Running", vehicle: "SUV - Toyota RAV4", plate: "ABC-1234", location: "Intersection 4th & Main", time: "10 mins ago", status: "Unverified", severity: "High" },
    { id: "V-8491", type: "Speeding (85 in 55)", vehicle: "Sedan - Honda Civic", plate: "XYZ-9876", location: "Highway 90 North", time: "1 hour ago", status: "Verified", severity: "High" },
    { id: "V-8490", type: "Illegal U-Turn", vehicle: "Truck - Ford F150", plate: "LMN-456", location: "Downtown Blvd", time: "3 hours ago", status: "Verified", severity: "Medium" },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Violations Feed</h1>
          <p className="text-slate-500 text-sm mt-1">Review and manage detected traffic incidents</p>
        </div>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium shadow-sm hover:bg-blue-700 transition flex items-center gap-2">
          <ShieldAlert size={18} /> Export Report
        </button>
      </div>

      {/* Feed Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {incidents.map((incident) => (
          <div key={incident.id} className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden hover:shadow-md transition-shadow cursor-pointer group">
            
            {/* Image Placeholder */}
            <div className="h-40 bg-slate-800 relative flex items-center justify-center overflow-hidden">
              <Camera size={40} className="text-slate-600" />
              <div className="absolute top-3 left-3 px-2.5 py-1 bg-white/90 backdrop-blur-sm text-slate-800 text-xs font-bold rounded shadow-sm">{incident.id}</div>
              <div className={`absolute top-3 right-3 px-2.5 py-1 text-white text-xs font-bold rounded shadow-sm ${incident.severity === "High" ? "bg-red-500" : "bg-orange-500"}`}>{incident.severity}</div>
            </div>
            
            {/* Details */}
            <div className="p-5">
              <h3 className="font-bold text-slate-800 text-lg flex items-center gap-2">
                <AlertTriangle size={18} className={incident.severity === "High" ? "text-red-500" : "text-orange-500"} /> 
                {incident.type}
              </h3>
              <div className="mt-4 space-y-2">
                <div className="flex items-center gap-3 text-sm text-slate-600"><Car size={16} className="text-slate-400" /><span>{incident.vehicle} &bull; <strong className="text-slate-800">{incident.plate}</strong></span></div>
                <div className="flex items-center gap-3 text-sm text-slate-600"><MapPin size={16} className="text-slate-400" /><span>{incident.location}</span></div>
                <div className="flex items-center gap-3 text-sm text-slate-600"><Calendar size={16} className="text-slate-400" /><span>{incident.time}</span></div>
              </div>

              {/* Card Footer */}
              <div className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-between">
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-md ${incident.status === "Verified" ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-600"}`}>{incident.status}</span>
                <span className="text-blue-600 text-sm font-medium flex items-center group-hover:underline">Review <ChevronRight size={16} /></span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Violations;