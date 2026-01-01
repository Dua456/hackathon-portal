import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import DashboardContent from '../components/DashboardContent';
import StudentEnrollment from '../components/StudentEnrollment';
import StudentRegistration from '../components/StudentRegistration';
import PaymentRecords from '../components/PaymentRecords';
import Courses from '../components/Courses';
import Attendance from '../components/Attendance';
import Assignments from '../components/Assignments';

const Dashboard = () => {
  const [activePage, setActivePage] = useState('dashboard');

  // Add effect to handle closing sidebar when clicking outside on mobile
  useEffect(() => {
    const handleClickOutside = (event) => {
      const sidebar = document.getElementById('sidebar');
      const toggle = document.querySelector('.menu-toggle');
      const isClickInsideSidebar = sidebar && sidebar.contains(event.target);
      const isClickOnToggle = toggle && toggle.contains(event.target);

      if (sidebar && !isClickInsideSidebar && !isClickOnToggle && sidebar.classList.contains('show')) {
        // Close sidebar by removing the 'show' class
        sidebar.classList.remove('show');
        const overlay = document.getElementById('sidebarOverlay');
        if (overlay) {
          overlay.classList.remove('show');
        }
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, []);

  const renderActivePage = () => {
    switch(activePage) {
      case 'dashboard':
        return <DashboardContent />;
      case 'enrollment':
        return <StudentEnrollment />;
      case 'registration':
        return <StudentRegistration />;
      case 'payment':
        return <PaymentRecords />;
      case 'courses':
        return <Courses />;
      case 'attendance':
        return <Attendance />;
      case 'assignment':
        return <Assignments />;
      default:
        return <DashboardContent />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <div id="sidebarOverlay" className="fixed inset-0 bg-black bg-opacity-50 z-40 hidden"></div>
      <Header onLogout={() => window.location.href = '/login'} />

      <div className="flex flex-1">
        <Sidebar activePage={activePage} onNavigate={setActivePage} />

        <main className="flex-1 p-6 bg-gray-100">
          {renderActivePage()}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;