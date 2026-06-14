import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import { Outlet } from "react-router-dom";
import "../styles/layout.css";

const MainLayout = () => {
  return (
    <div className="layout">
      
      {/* Sidebar Component */}
      <Sidebar />

      {/* Main Content Wrapper */}
      <div className="main">
        
        {/* Top Navigation */}
        <Navbar />

        {/* Scrollable Page Content */}
        <div className="content">
          <Outlet />
        </div>

      </div>
      
    </div>
  );
};

export default MainLayout;