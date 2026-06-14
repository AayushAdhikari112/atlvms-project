import {
  LayoutDashboard,
  Upload,
  Video,
  AlertTriangle,
  BarChart3,
  FileText,
  Settings,
  LogOut,
  ShieldCheck
} from "lucide-react";

import { NavLink, useNavigate } from "react-router-dom";

const menuItems = [
  {
    name: "Dashboard",
    icon: LayoutDashboard,
    path: "/",
  },
  {
    name: "Upload Video",
    icon: Upload,
    path: "/upload-video",
  },
  {
    name: "Video Library",
    icon: Video,
    path: "/video-library",
  },
  {
    name: "Violations",
    icon: AlertTriangle,
    path: "/violations",
  },
  {
    name: "Reports",
    icon: FileText,
    path: "/reports",
  },
  {
    name: "Analytics",
    icon: BarChart3,
    path: "/analytics",
  },
  {
    name: "Settings",
    icon: Settings,
    path: "/settings",
  },
];

const Sidebar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Placeholder for future logic
    navigate("/");
  };

  return (
    <div className="sidebar">

      {/* Logo */}
      <div className="sidebar-header">
        <div className="brand-logo">
          <ShieldCheck size={28} className="brand-icon text-green-500" />
          <h1 className="logo-text">TrafficGuard</h1>
        </div>
        <p className="brand-subtitle">Violation Monitoring System</p>
      </div>

      {/* Menu */}
      <nav className="sidebar-menu">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === "/"}
              className="menu-item"
            >
              <Icon size={20} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Logout */}
      <button className="logout-btn" onClick={handleLogout}>
        <LogOut size={18} />
        <span>Logout</span>
      </button>

    </div>
  );
};

export default Sidebar;