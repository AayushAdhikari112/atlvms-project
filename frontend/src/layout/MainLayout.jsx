import Sidebar from "./Sidebar";
import { Outlet, useNavigate } from "react-router-dom";

const MainLayout = () => {
  const navigate = useNavigate();

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans">

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden relative">

        {/* Top Header */}
        <header className="h-16 glass-panel border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-20 animate-fade-in-up">

          <div className="flex-1">
            {/* Global Search could go here - left empty for clean layout */}
          </div>

          <div className="flex items-center gap-4">

            {/* Date Card */}
            <div className="glass-panel border border-slate-200 rounded-xl px-4 py-2 shadow-sm flex flex-col justify-center animate-fade-in-up delay-100">
              <p className="text-sm font-semibold text-slate-700">
                24 May 2025
              </p>
            </div>

            {/* User Card */}
            <div 
              onClick={() => navigate('/settings')}
              className="glass-panel border border-slate-200 rounded-xl px-4 py-2 shadow-sm flex items-center gap-3 cursor-pointer hover-lift transition animate-fade-in-up delay-200"
            >
              <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-sm">A</div>
              <p className="text-sm font-semibold text-slate-700">
                Admin
              </p>
            </div>

          </div>

        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-slate-50/50 p-6 lg:p-8 animate-fade-in-up delay-300">
          <div className="max-w-7xl mx-auto w-full">
            <Outlet />
          </div>
        </main>

      </div>

    </div>
  );
};

export default MainLayout;