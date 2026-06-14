import { Routes, Route } from "react-router-dom";

import MainLayout from "../layout/MainLayout";

import Dashboard from "../pages/Dashboard";
import UploadVideo from "../pages/UploadVideo";
import VideoLibrary from "../pages/VideoLibrary";
import Violations from "../pages/Violations";
import Reports from "../pages/Reports";
import Analytics from "../pages/Analytics";
import Settings from "../pages/Settings";

const AppRoutes = () => {
  return (
    <Routes>

      <Route element={<MainLayout />}>

        <Route path="/" element={<Dashboard />} />

        <Route
          path="/upload-video"
          element={<UploadVideo />}
        />

        <Route
          path="/video-library"
          element={<VideoLibrary />}
        />

        <Route
          path="/violations"
          element={<Violations />}
        />

        <Route
          path="/reports"
          element={<Reports />}
        />

        <Route
          path="/analytics"
          element={<Analytics />}
        />

        <Route
          path="/settings"
          element={<Settings />}
        />

      </Route>

    </Routes>
  );
};

export default AppRoutes;