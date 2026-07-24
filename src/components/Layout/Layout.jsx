import React, { useState } from 'react';
import Sidebar from "./Sidebar";

function Layout({ children }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState("hari");

  return (
    <div className="app-layout">
      <header className="app-header">
        <button
          className="btn-hamburger"
          onClick={() => setIsSidebarOpen(true)}
        >
          ☰
        </button>

        <div className="header-title">
          <h1>Pembukuan Trip</h1>
          <p>GrabBike Hemat & Standard</p>
        </div>
      </header>

      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        activeMenu={activeMenu}
        onMenuChange={setActiveMenu}
      />

      <main className="app-content">{children}</main>
    </div>
  );
}

export default Layout;
 Layout