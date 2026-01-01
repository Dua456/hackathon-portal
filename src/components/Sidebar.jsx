import React from 'react';

const Sidebar = ({ activePage, onNavigate }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '🏠' },
    { id: 'enrollment', label: 'Student Enrollment', icon: '👥' },
    { id: 'registration', label: 'Student Registration', icon: '➕' },
    { id: 'payment', label: 'Payment', icon: '💰' },
    { id: 'courses', label: 'Courses', icon: '📚' },
    { id: 'attendance', label: 'Attendance', icon: '📅' },
    { id: 'assignment', label: 'Assignments', icon: '📝' }
  ];

  return (
    <aside id="sidebar" className="w-64 bg-gray-800 text-white min-h-screen fixed md:relative z-50 transform -translate-x-full md:translate-x-0 transition-transform duration-300">
      <div className="p-4">
        {menuItems.map((item) => (
          <div
            key={item.id}
            className={`flex items-center p-3 my-2 rounded cursor-pointer transition-colors ${
              activePage === item.id
                ? 'bg-blue-600 text-white'
                : 'hover:bg-gray-700'
            }`}
            onClick={() => onNavigate(item.id)}
          >
            <span className="mr-3">{item.icon}</span>
            <span>{item.label}</span>
          </div>
        ))}
      </div>
    </aside>
  );
};

export default Sidebar;