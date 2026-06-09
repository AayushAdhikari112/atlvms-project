import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Video, Settings as SettingsIcon } from 'lucide-react';

export default function Sidebar() {
  // A helper function to handle active link styling
  const navClass = ({ isActive }) =>
    `flex items-center gap-3 p-3 rounded-lg transition-colors ${
      isActive ? 'bg-blue-50 text-blue-600 font-medium' : 'text-gray-600 hover:bg-gray-100'
    }`;

  return (
    <aside className="w-64 bg-white border-r border-gray-200 h-full flex flex-col">
      <div className="p-6 border-b border-gray-200">
        <h1 className="text-2xl font-bold text-blue-600 tracking-tight">ATLVMS</h1>
        <p className="text-sm text-gray-500">Traffic Monitoring</p>
      </div>
      
      <nav className="flex-1 p-4 space-y-2">
        <NavLink to="/dashboard" className={navClass}>
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </NavLink>
        
        <NavLink to="/triage" className={navClass}>
          <Video size={20} />
          <span>Triage Inbox</span>
        </NavLink>

        <NavLink to="/settings" className={navClass}>
          <SettingsIcon size={20} />
          <span>Settings</span>
        </NavLink>
      </nav>
    </aside>
  );
}