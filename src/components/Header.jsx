import React from 'react';

const Header = ({ onLogout }) => {
  const toggleSidebar = () => {
    const sidebar = document.getElementById("sidebar");
    const overlay = document.getElementById("sidebarOverlay");
    if (sidebar && overlay) {
      sidebar.classList.toggle("show");
      overlay.classList.toggle("show");
    }
  };

  return (
    <nav className="bg-blue-600 text-white p-4 shadow-md">
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-4">
          <button className="text-white text-2xl focus:outline-none" onClick={toggleSidebar}>☰</button>
          <h1 className="text-xl font-bold">Admin Dashboard</h1>
        </div>
        <button className="bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded transition" onClick={onLogout}>Logout</button>
      </div>
    </nav>
  );
};

export default Header;