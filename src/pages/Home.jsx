import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-blue-500 to-purple-600">
      <div className="w-full max-w-md bg-white rounded-xl p-10 shadow-xl text-center">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-4">🎓 Student Portal</h1>
        <p className="text-lg text-center text-gray-600 mb-8">Welcome to Student Management System</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/signup" className="bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 px-6 rounded-lg font-semibold cursor-pointer transition-all duration-300 hover:transform hover:-translate-y-0.5 hover:shadow-lg">Create Account</Link>
          <Link to="/login" className="bg-gray-600 hover:bg-gray-700 text-white py-3 px-6 rounded-lg font-semibold cursor-pointer transition">Login</Link>
        </div>
      </div>
    </div>
  );
};

export default Home;