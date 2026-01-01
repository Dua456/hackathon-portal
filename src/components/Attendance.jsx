import React, { useState, useEffect } from 'react';

const Attendance = () => {
  const [students] = useState(() => {
    // Load students from localStorage
    return JSON.parse(localStorage.getItem("students")) || [];
  });

  // Generate attendance records based on students
  const attendanceRecords = students.map((student, index) => ({
    id: index + 1,
    studentName: student.name,
    date: new Date().toISOString().split('T')[0],
    status: Math.random() > 0.3 ? 'Present' : 'Absent' // Random status for demo
  }));

  return (
    <div id="attendanceContent" className="w-full">
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-bold mb-4 text-gray-800">Attendance Records</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Student Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {attendanceRecords.map((attendance) => (
                <tr key={attendance.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{attendance.id}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{attendance.studentName}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{attendance.date}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      attendance.status === 'Present'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {attendance.status}
                    </span>
                  </td>
                </tr>
              ))}
              {attendanceRecords.length === 0 && (
                <tr>
                  <td colSpan="4" className="px-6 py-4 text-center text-sm text-gray-500">No attendance records</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Attendance;