import {
  LayoutDashboard,
  Upload,
  Video,
  AlertTriangle,
  FileText,
  BarChart3,
  Settings,
  LogOut,
} from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";

const Sidebar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    alert("Logging out...");
    navigate("/");
  };

  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard, path: "/" },
    { name: "Upload Video", icon: Upload, path: "/upload-video" },
    { name: "Video Library", icon: Video, path: "/video-library" },
    { name: "Violations", icon: AlertTriangle, path: "/violations" },
    { name: "Reports", icon: FileText, path: "/reports" },
    { name: "Analytics", icon: BarChart3, path: "/analytics" },
    { name: "Settings", icon: Settings, path: "/settings" },
  ];

  return (
    <aside className="w-[260px] flex-shrink-0 min-h-screen bg-white/90 glass-panel border-r border-slate-200 flex flex-col z-30 relative animate-slide-in-right">

      {/* Logo Section */}
      <div className="px-6 pt-6 pb-4">

        <div className="flex items-center gap-3">

          {/* Traffic Light */}
          <div className="relative w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center shadow-md animate-float">
            <div className="flex gap-1">
              <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse-glow"></div>
              <div className="w-2 h-2 rounded-full bg-amber-400"></div>
              <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
            </div>
          </div>

          <div>
            <h1 className="text-xl font-extrabold text-gradient-primary tracking-tight leading-none">
              TrafficGuard
            </h1>

            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mt-1">
              System Admin
            </p>
          </div>

        </div>

      </div>

      {/* Menu */}
      <div className="flex-1 px-4 pt-4 space-y-1">

        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) => {
                const baseClasses = "flex items-center gap-3 px-3.5 py-3 rounded-xl transition-all font-medium text-[15px]";
                return isActive 
                  ? `${baseClasses} bg-indigo-50 text-indigo-700 shadow-sm border border-indigo-100/50`
                  : `${baseClasses} text-slate-600 hover:bg-slate-50 hover:text-slate-900`;
              }}
            >
              {({ isActive }) => (
                <>
                  <Icon size={20} className={isActive ? "text-indigo-600" : "text-slate-400"} />
                  <span>
                {item.name}
              </span>
                </>
              )}
            </NavLink>
          );
        })}

      </div>

      {/* Logout */}
      <div className="p-4 mb-4">

        <button 
          onClick={handleLogout}
          className="w-full flex items-center gap-3 border border-slate-200 rounded-xl px-4 py-4 text-slate-600 hover:bg-slate-50 transition cursor-pointer"
        >

          <LogOut size={20} />

          <span className="font-medium">
            Logout
          </span>

        </button>

      </div>

    </aside>
  );
};

export default Sidebar;