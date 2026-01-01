import React, { useState, useEffect } from 'react';

const DashboardContent = () => {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    // Load students from localStorage
    const savedStudents = JSON.parse(localStorage.getItem("students")) || [];
    setStudents(savedStudents);
  }, []);

  const totalStudents = students.length;
  const totalPayments = students.length * 4000;

  // Get recent students (last 5)
  const recentStudents = students.slice(-5);

  return (
    <div id="dashboardContent" className="w-full">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Dashboard Overview</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-blue-500 text-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold mb-2">Total Students</h3>
          <p id="totalStudents" className="text-3xl font-bold">{totalStudents}</p>
        </div>
        <div className="bg-green-500 text-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold mb-2">Total Payments</h3>
          <p id="totalPayments" className="text-3xl font-bold">Rs {totalPayments.toLocaleString()}</p>
        </div>
        <div className="bg-purple-500 text-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold mb-2">Courses</h3>
          <p className="text-3xl font-bold">5</p>
        </div>
        <div className="bg-orange-500 text-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold mb-2">Attendance</h3>
          <p className="text-3xl font-bold">0%</p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-bold mb-4 text-gray-800">Recent Students</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Image</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Course</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Campus</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Teacher</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Days</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Timing</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {recentStudents.map((student, index) => (
                <tr key={student.id || index}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <img
                      src={student.image}
                      className="w-10 h-10 rounded-full object-cover"
                      alt={student.name}
                    />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{student.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{student.email}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{student.course}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{student.campus}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{student.teacher}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{student.days}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{student.timing}</td>
                </tr>
              ))}
              {recentStudents.length === 0 && (
                <tr>
                  <td colSpan="8" className="px-6 py-4 text-center text-sm text-gray-500">No recent students</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DashboardContent;