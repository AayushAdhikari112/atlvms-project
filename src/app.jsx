import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/layout/Sidebar';

// Temporary placeholders for our pages until we build them
const Dashboard = () => <div className="p-8"><h1 className="text-3xl font-bold text-gray-800">Dashboard</h1><p className="text-gray-500 mt-2">High-level metrics will go here.</p></div>;
const TriageInbox = () => <div className="p-8"><h1 className="text-3xl font-bold text-gray-800">Triage Inbox</h1><p className="text-gray-500 mt-2">The flagged video queue will go here.</p></div>;
const Settings = () => <div className="p-8"><h1 className="text-3xl font-bold text-gray-800">Settings</h1><p className="text-gray-500 mt-2">ML thresholds and system config will go here.</p></div>;

export default function App() {
  return (
    <BrowserRouter>
      {/* The main container taking up the full screen */}
      <div className="flex h-screen w-full bg-gray-50 font-sans text-gray-900">
        
        {/* Persistent Sidebar on the left */}
        <Sidebar />

        {/* Dynamic Content Area on the right */}
        <main className="flex-1 overflow-y-auto">
          <Routes>
            {/* Redirect the root URL straight to the dashboard */}
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/triage" element={<TriageInbox />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </main>

      </div>
    </BrowserRouter>
  );
}