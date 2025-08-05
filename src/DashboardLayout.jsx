// src/DashboardLayout.jsx
import React from 'react';
import Topbar from './components/Topbar';

function DashboardLayout({ children }) {
  return (
    <div className="min-h-screen bg-[#e8f1f7] flex flex-col">
      <Topbar />
      <main className="flex-1 p-6 overflow-auto">{children}</main>
    </div>
  );
}

export default DashboardLayout;

