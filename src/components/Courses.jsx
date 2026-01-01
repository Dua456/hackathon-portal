import React from 'react';

const Courses = () => {
  const courses = [
    {
      id: 1,
      name: 'Web Development',
      duration: '6 months',
      fee: 'Rs 4,000'
    },
    {
      id: 2,
      name: 'Graphic Design',
      duration: '6 months',
      fee: 'Rs 3,000'
    },
    {
      id: 3,
      name: 'Mobile App Development',
      duration: '8 months',
      fee: 'Rs 7,000'
    },
    {
      id: 4,
      name: 'Digital Marketing',
      duration: '4 months',
      fee: 'Rs 4,000'
    },
    {
      id: 5,
      name: 'Data Science',
      duration: '10 months',
      fee: 'Rs 5,000'
    }
  ];

  return (
    <div id="coursesContent" className="w-full">
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-bold mb-4 text-gray-800">Available Courses</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <div key={course.id} className="border rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow">
              <h3 className="text-lg font-semibold mb-2 text-gray-800">{course.name}</h3>
              <p className="text-gray-600 mb-1">Duration: {course.duration}</p>
              <p className="text-gray-600">Fee: {course.fee}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Courses;