import React from 'react';

const Assignments = () => {
  const assignments = [
    {
      id: 1,
      title: 'JavaScript Basics',
      dueDate: '2024-10-15',
      status: 'Pending'
    },
    {
      id: 2,
      title: 'React Components',
      dueDate: '2024-10-20',
      status: 'Pending'
    },
    {
      id: 3,
      title: 'Database Design',
      dueDate: '2024-10-25',
      status: 'Pending'
    },
    {
      id: 4,
      title: 'UI/UX Project',
      dueDate: '2024-10-30',
      status: 'Pending'
    }
  ];

  return (
    <div id="assignmentContent" className="w-full">
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-bold mb-4 text-gray-800">Assignments</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {assignments.map((assignment) => (
            <div key={assignment.id} className="border rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow">
              <h3 className="text-lg font-semibold mb-2 text-gray-800">{assignment.title}</h3>
              <p className="text-gray-600 mb-1">Due Date: {assignment.dueDate}</p>
              <p className="text-gray-600">Status: <span className="font-medium text-yellow-600">{assignment.status}</span></p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Assignments;