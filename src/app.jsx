import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';

// Pages
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import Visitors from './pages/Visitors';
import Payments from './pages/Payments';
import Complaints from './pages/Complaints';
import Amenities from './pages/Amenities';
import Notices from './pages/Notices';
import Staff from './pages/Staff';
import Residents from './pages/Residents';
import Settings from './pages/Settings';

const pageMeta = {
  '/dashboard':  { title: 'Dashboard',      subtitle: 'Welcome back, Rahul 👋' },
  '/visitors':   { title: 'Visitor Log',     subtitle: 'Monitor all entry & exit activity' },
  '/payments':   { title: 'Payments',        subtitle: 'Maintenance billing & transactions' },
  '/complaints': { title: 'Complaints',      subtitle: 'Resident helpdesk & issue tracking' },
  '/amenities':  { title: 'Amenities',       subtitle: 'Book and manage shared spaces' },
  '/notices':    { title: 'Notice Board',    subtitle: 'Society announcements & updates' },
  '/staff':      { title: 'Staff',           subtitle: 'Attendance & staff management' },
  '/residents':  { title: 'Residents',       subtitle: 'All resident directory' },
  '/settings':   { title: 'Settings',        subtitle: 'App configuration & preferences' },
};

function AppLayout({ children, path }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const meta = pageMeta[path] || { title: 'GateSense', subtitle: '' };

  return (
    <div className="app-layout">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="main-content">
        <Topbar
          title={meta.title}
          subtitle={meta.subtitle}
          onMenuClick={() => setSidebarOpen(!sidebarOpen)}
        />
        <div className="page-content">
          {children}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/dashboard"  element={<AppLayout path="/dashboard"><Dashboard /></AppLayout>} />
        <Route path="/visitors"   element={<AppLayout path="/visitors"><Visitors /></AppLayout>} />
        <Route path="/payments"   element={<AppLayout path="/payments"><Payments /></AppLayout>} />
        <Route path="/complaints" element={<AppLayout path="/complaints"><Complaints /></AppLayout>} />
        <Route path="/amenities"  element={<AppLayout path="/amenities"><Amenities /></AppLayout>} />
        <Route path="/notices"    element={<AppLayout path="/notices"><Notices /></AppLayout>} />
        <Route path="/staff"      element={<AppLayout path="/staff"><Staff /></AppLayout>} />
        <Route path="/residents"  element={<AppLayout path="/residents"><Residents /></AppLayout>} />
        <Route path="/settings"   element={<AppLayout path="/settings"><Settings /></AppLayout>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}