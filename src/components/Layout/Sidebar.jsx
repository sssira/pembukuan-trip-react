function Sidebar({ isOpen, onClose, activeMenu, onMenuChange }) {
  const menuItems = [
    { id: "hari", label: "Hari Ini", icon: "📅" },
    { id: "minggu", label: "Minggu Ini", icon: "📊" },
    { id: "bulan", label: "Bulan Ini", icon: "📈" },
    { id: "settings", label: "Pengaturan", icon: "⚙️" },
  ];

  return (
    <>
      {isOpen && <div className="sidebar-overlay" onClick={onClose}></div>}

      <aside className={`sidebar ${isOpen ? "open" : ""}`}>
        <div className="sidebar-header">
          <h3>Menu Pembukuan</h3>
          <button className="btn-close-sidebar" onClick={onClose}>
            ✕
          </button>
        </div>

        <nav className="sidebar-menu">
          {menuItems.map((item) => (
            <button
              key={item.id}
              className={`menu-item ${activeMenu === item.id ? "active" : ""}`}
              onClick={() => {
                onMenuChange(item.id);
                onClose();
              }}
            >
              <span className="menu-icon">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <small>v0.1.0 • React + Vite</small>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
