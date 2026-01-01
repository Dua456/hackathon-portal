import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Swal from 'sweetalert2';
import { auth, createUserWithEmailAndPassword } from '../services/firebase';

const Signup = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Password match check
    if (password !== confirmPassword) {
      Swal.fire({
        icon: 'error',
        title: 'Password Mismatch',
        text: 'Passwords do not match!',
        confirmButtonColor: '#4a90e2'
      });
      return;
    }

    // Password length check
    if (password.length < 6) {
      Swal.fire({
        icon: 'warning',
        title: 'Weak Password',
        text: 'Password must be at least 6 characters!',
        confirmButtonColor: '#4a90e2'
      });
      return;
    }

    // Show loading
    Swal.fire({
      title: 'Creating Account...',
      text: 'Please wait',
      allowOutsideClick: false,
      didOpen: () => {
        Swal.showLoading();
      }
    });

    try {
      await createUserWithEmailAndPassword(auth, email, password);

      // Success message
      Swal.fire({
        icon: 'success',
        title: 'Success!',
        text: 'Account created successfully!',
        confirmButtonColor: '#4a90e2',
        timer: 2000,
        showConfirmButton: false
      }).then(() => {
        navigate('/login');
      });

    } catch (error) {
      let errorMessage = 'Something went wrong!';

      if (error.code === 'auth/email-already-in-use') {
        errorMessage = 'Email already registered!';
      } else if (error.code === 'auth/invalid-email') {
        errorMessage = 'Invalid email address!';
      } else if (error.code === 'auth/weak-password') {
        errorMessage = 'Password is too weak!';
      }

      Swal.fire({
        icon: 'error',
        title: 'Error!',
        text: errorMessage,
        confirmButtonColor: '#4a90e2'
      });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-blue-500 to-purple-600">
      <div className="w-full max-w-md bg-white rounded-xl p-10 shadow-xl">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-2">Create Account</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-5">
            <label className="block text-gray-700 mb-2 font-semibold">Email:</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 border-2 border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-500 transition"
              required
            />
          </div>
          <div className="mb-5">
            <label className="block text-gray-700 mb-2 font-semibold">Password:</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 border-2 border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-500 transition"
              required
            />
          </div>
          <div className="mb-5">
            <label className="block text-gray-700 mb-2 font-semibold">Confirm Password:</label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full p-3 border-2 border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-500 transition"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 px-4 rounded-lg font-semibold cursor-pointer transition-all duration-300 hover:transform hover:-translate-y-0.5 hover:shadow-lg"
          >
            Sign Up
          </button>
          <p className="text-center mt-5 text-gray-600">Already have an account? <Link to="/login" className="text-blue-500 font-semibold hover:underline">Login</Link></p>
        </form>
        <div id="message"></div>
      </div>
    </div>
  );
};

export default Signup;