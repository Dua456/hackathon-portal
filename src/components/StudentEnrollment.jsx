import React, { useState, useEffect } from 'react';

const StudentEnrollment = () => {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    // Load students from localStorage
    const savedStudents = JSON.parse(localStorage.getItem("students")) || [];
    setStudents(savedStudents);
  }, []);

  const handleEdit = (id) => {
    // Navigate to registration page with edit mode
    // This would be handled by React Router in a full implementation
    console.log('Edit student with id:', id);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      const updatedStudents = students.filter(student => student.id !== id);
      localStorage.setItem("students", JSON.stringify(updatedStudents));
      setStudents(updatedStudents);
      alert("Student deleted successfully!");
    }
  };

  return (
    <div id="enrollmentContent" className="w-full">
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-bold mb-4 text-gray-800">Student Enrollment</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Image</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Course</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Phone</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Campus</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Teacher</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Days</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Timing</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Enroll Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {students.map((student) => (
                <tr key={student.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{student.id}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <img
                      src={student.image}
                      className="w-12 h-12 rounded-full object-cover"
                      alt={student.name}
                    />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{student.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{student.email}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{student.course}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{student.phone}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{student.campus}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{student.teacher}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{student.days}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{student.timing}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{student.enrollDate}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <button className="bg-blue-500 hover:bg-blue-600 text-white py-1 px-3 rounded mr-2 transition" onClick={() => handleEdit(student.id)}>Edit</button>
                    <button className="bg-red-500 hover:bg-red-600 text-white py-1 px-3 rounded transition" onClick={() => handleDelete(student.id)}>Delete</button>
                  </td>
                </tr>
              ))}
              {students.length === 0 && (
                <tr>
                  <td colSpan="12" className="px-6 py-4 text-center text-sm text-gray-500">No students enrolled</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default StudentEnrollment;