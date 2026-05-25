import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  return (
    <div style={{ display:'flex', height:'100vh', overflow:'hidden' }}>
      <Sidebar open={sidebarOpen} onClose={()=>setSidebarOpen(false)}/>
      <div style={{ flex:1, display:'flex', flexDirection:'column', overflow:'hidden' }}>
        <Topbar onMenuClick={()=>setSidebarOpen(!sidebarOpen)}/>
        <main style={{ flex:1, overflowY:'auto', padding:0 }}>
          <Outlet/>
        </main>
      </div>
    </div>
  );
}