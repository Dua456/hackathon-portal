import React, { useState, useEffect } from 'react';

const StudentRegistration = () => {
  const [students, setStudents] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    course: '',
    campus: '',
    teacher: '',
    days: '',
    timing: '',
    enrollDate: '',
    image: ''
  });
  const [imagePreview, setImagePreview] = useState('');

  useEffect(() => {
    // Load students from localStorage
    const savedStudents = JSON.parse(localStorage.getItem("students")) || [];
    setStudents(savedStudents);
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = function (e) {
        setFormData(prev => ({
          ...prev,
          image: e.target.result
        }));
        setImagePreview(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validation
    if (!formData.name || !formData.email || !formData.phone || !formData.course ||
        !formData.campus || !formData.teacher || !formData.days || !formData.timing || !formData.enrollDate) {
      alert("Please fill all required fields!");
      return;
    }

    if (!formData.image && !editingId) {
      alert("Please select an image!");
      return;
    }

    const newStudent = {
      ...formData,
      id: editingId ? editingId : (students.length ? Math.max(...students.map(s => s.id)) + 1 : 1)
    };

    let updatedStudents;
    if (editingId) {
      // Update existing student
      updatedStudents = students.map(student =>
        student.id === editingId ? newStudent : student
      );
      alert("Student Updated Successfully!");
    } else {
      // Add new student
      updatedStudents = [...students, newStudent];
      alert("Student Registered Successfully!");
    }

    localStorage.setItem("students", JSON.stringify(updatedStudents));
    setStudents(updatedStudents);

    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      course: '',
      campus: '',
      teacher: '',
      days: '',
      timing: '',
      enrollDate: '',
      image: ''
    });
    setImagePreview('');
    setEditingId(null);
  };

  const handleEdit = (id) => {
    const student = students.find(s => s.id === id);
    if (student) {
      setFormData({
        name: student.name,
        email: student.email,
        phone: student.phone,
        course: student.course,
        campus: student.campus,
        teacher: student.teacher,
        days: student.days,
        timing: student.timing,
        enrollDate: student.enrollDate,
        image: student.image
      });
      setImagePreview(student.image);
      setEditingId(id);
    }
  };

  const handleCancel = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      course: '',
      campus: '',
      teacher: '',
      days: '',
      timing: '',
      enrollDate: '',
      image: ''
    });
    setImagePreview('');
    setEditingId(null);
  };

  return (
    <div id="registrationContent" className="hidden active:block animate-fadeIn">
      <div className="bg-white p-4 md:p-6 rounded-xl shadow-md mb-5">
        <h2 id="formTitle" className="mb-5 text-xl md:text-2xl font-bold text-gray-800">{editingId ? "Update Student" : "Student Registration"}</h2>
        <div className="max-w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5 mb-8">
            <div className="mb-0">
              <label className="block mb-2 text-gray-700 font-medium text-sm md:text-base">Student Image *</label>
              <input
                type="file"
                id="studentImage"
                accept="image/*"
                onChange={handleImageChange}
                className="w-full p-2.5 md:p-3 border border-gray-300 rounded-md text-sm md:text-base transition-colors duration-300 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30"
              />
              {imagePreview && (
                <div id="imagePreview" className="mt-2.5 min-h-[100px]">
                  <img
                    src={imagePreview}
                    className="max-w-[100px] max-h-[100px] rounded-full border-2 border-gray-300"
                    alt="Preview"
                  />
                </div>
              )}
            </div>

            <div className="mb-0">
              <label className="block mb-2 text-gray-700 font-medium text-sm md:text-base">Student Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Enter student name"
                className="w-full p-2.5 md:p-3 border border-gray-300 rounded-md text-sm md:text-base transition-colors duration-300 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30"
              />
            </div>

            <div className="mb-0">
              <label className="block mb-2 text-gray-700 font-medium text-sm md:text-base">Email *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Enter email"
                className="w-full p-2.5 md:p-3 border border-gray-300 rounded-md text-sm md:text-base transition-colors duration-300 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30"
              />
            </div>

            <div className="mb-0">
              <label className="block mb-2 text-gray-700 font-medium text-sm md:text-base">Phone *</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="e.g., 0300-1234567"
                className="w-full p-2.5 md:p-3 border border-gray-300 rounded-md text-sm md:text-base transition-colors duration-300 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30"
              />
            </div>

            <div className="mb-0">
              <label className="block mb-2 text-gray-700 font-medium text-sm md:text-base">Course *</label>
              <select
                name="course"
                value={formData.course}
                onChange={handleInputChange}
                className="w-full p-2.5 md:p-3 border border-gray-300 rounded-md text-sm md:text-base transition-colors duration-300 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30"
              >
                <option value="">Select Course</option>
                <option value="Web Development">Web Development</option>
                <option value="Graphic Design">Graphic Design</option>
                <option value="Mobile App Development">Mobile App Development</option>
                <option value="Digital Marketing">Digital Marketing</option>
                <option value="Data Science">Data Science</option>
              </select>
            </div>

            <div className="mb-0">
              <label className="block mb-2 text-gray-700 font-medium text-sm md:text-base">Campus *</label>
              <select
                name="campus"
                value={formData.campus}
                onChange={handleInputChange}
                className="w-full p-2.5 md:p-3 border border-gray-300 rounded-md text-sm md:text-base transition-colors duration-300 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30"
              >
                <option value="">Select Campus</option>
                <option value="Main Campus">Main Campus</option>
                <option value="North Campus">North Campus</option>
                <option value="South Campus">South Campus</option>
                <option value="East Campus">East Campus</option>
                <option value="West Campus">West Campus</option>
              </select>
            </div>

            <div className="mb-0">
              <label className="block mb-2 text-gray-700 font-medium text-sm md:text-base">Teacher *</label>
              <select
                name="teacher"
                value={formData.teacher}
                onChange={handleInputChange}
                className="w-full p-2.5 md:p-3 border border-gray-300 rounded-md text-sm md:text-base transition-colors duration-300 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30"
              >
                <option value="">Select Teacher</option>
                <option value="Sir Ahmed">Sir Ahmed</option>
                <option value="Sir Hassan">Sir Hassan</option>
                <option value="Miss Ayesha">Miss Ayesha</option>
                <option value="Sir Ali">Sir Ali</option>
                <option value="Miss Fatima">Miss Fatima</option>
              </select>
            </div>

            <div className="mb-0">
              <label className="block mb-2 text-gray-700 font-medium text-sm md:text-base">Days *</label>
              <select
                name="days"
                value={formData.days}
                onChange={handleInputChange}
                className="w-full p-2.5 md:p-3 border border-gray-300 rounded-md text-sm md:text-base transition-colors duration-300 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30"
              >
                <option value="">Select Days</option>
                <option value="Monday - Wednesday - Friday">Monday - Wednesday - Friday</option>
                <option value="Tuesday - Thursday - Saturday">Tuesday - Thursday - Saturday</option>
                <option value="Monday to Friday">Monday to Friday</option>
                <option value="Saturday - Sunday">Saturday - Sunday</option>
              </select>
            </div>

            <div className="mb-0">
              <label className="block mb-2 text-gray-700 font-medium text-sm md:text-base">Timing *</label>
              <select
                name="timing"
                value={formData.timing}
                onChange={handleInputChange}
                className="w-full p-2.5 md:p-3 border border-gray-300 rounded-md text-sm md:text-base transition-colors duration-300 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30"
              >
                <option value="">Select Timing</option>
                <option value="9:00 AM - 12:00 PM">9:00 AM - 12:00 PM</option>
                <option value="12:00 PM - 3:00 PM">12:00 PM - 3:00 PM</option>
                <option value="3:00 PM - 6:00 PM">3:00 PM - 6:00 PM</option>
                <option value="6:00 PM - 9:00 PM">6:00 PM - 9:00 PM</option>
              </select>
            </div>

            <div className="mb-0">
              <label className="block mb-2 text-gray-700 font-medium text-sm md:text-base">Enrollment Date *</label>
              <input
                type="date"
                name="enrollDate"
                value={formData.enrollDate}
                onChange={handleInputChange}
                className="w-full p-2.5 md:p-3 border border-gray-300 rounded-md text-sm md:text-base transition-colors duration-300 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30"
              />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <button className="py-2.5 md:p-3 bg-blue-500 text-white border-none rounded cursor-pointer text-base md:text-lg font-medium transition-colors duration-300 w-full sm:w-auto max-w-[200px] mx-auto" onClick={handleSubmit}>
              {editingId ? "Update Student" : "Register Student"}
            </button>
            {editingId && (
              <button className="py-2.5 md:p-3 bg-gray-500 text-white border-none rounded cursor-pointer text-base md:text-lg font-medium transition-colors duration-300 w-full sm:w-auto max-w-[200px] mx-auto" onClick={handleCancel}>
                Cancel
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentRegistration;