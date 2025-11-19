import React, { useEffect, useState } from 'react';
import { HashRouter, Routes, Route, Navigate, useLocation, Outlet } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import LoginPage from './pages/Login';
import NumbersPage from './pages/Numbers';
import BroadcastPage from './pages/Broadcast';
import ProxiesPage from './pages/Proxies';
import ClientsPage from './pages/Clients';
import HistoryPage from './pages/History';

const ProtectedLayout: React.FC = () => {
  const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return (
    <div className="flex min-h-screen bg-slate-100">
      <Sidebar />
      <main className="flex-1 ml-20 lg:ml-64 p-6 transition-all duration-300">
        <Outlet />
      </main>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        
        <Route element={<ProtectedLayout />}>
          <Route path="/" element={<Navigate to="/numbers" replace />} />
          <Route path="/numbers" element={<NumbersPage />} />
          <Route path="/broadcast" element={<BroadcastPage />} />
          <Route path="/proxies" element={<ProxiesPage />} />
          <Route path="/clients" element={<ClientsPage />} />
          <Route path="/history" element={<HistoryPage />} />
        </Route>
      </Routes>
    </HashRouter>
  );
};

export default App;