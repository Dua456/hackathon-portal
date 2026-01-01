import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Swal from 'sweetalert2';
import { auth, signInWithEmailAndPassword } from '../services/firebase';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Show loading
    Swal.fire({
      title: 'Logging in...',
      text: 'Please wait',
      allowOutsideClick: false,
      didOpen: () => {
        Swal.showLoading();
      }
    });

    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const userId = userCredential.user.uid;

      // Success message and redirect to dashboard
      Swal.fire({
        icon: 'success',
        title: 'Welcome Back!',
        text: 'Login successful',
        confirmButtonColor: '#667eea',
        timer: 1500,
        showConfirmButton: false
      }).then(() => {
        navigate('/dashboard');
      });

    } catch (error) {
      let errorMessage = 'Login failed!';

      if (error.code === 'auth/invalid-credential') {
        errorMessage = 'Invalid email or password!';
      } else if (error.code === 'auth/user-not-found') {
        errorMessage = 'No account found with this email!';
      } else if (error.code === 'auth/wrong-password') {
        errorMessage = 'Incorrect password!';
      } else if (error.code === 'auth/invalid-email') {
        errorMessage = 'Invalid email address!';
      } else if (error.code === 'auth/too-many-requests') {
        errorMessage = 'Too many attempts! Try again later.';
      }

      Swal.fire({
        icon: 'error',
        title: 'Error!',
        text: errorMessage,
        confirmButtonColor: '#667eea'
      });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-blue-500 to-purple-600">
      <div className="w-full max-w-md bg-white rounded-xl p-10 shadow-xl">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-2">Login</h2>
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
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 px-4 rounded-lg font-semibold cursor-pointer transition-all duration-300 hover:transform hover:-translate-y-0.5 hover:shadow-lg"
          >
            Login
          </button>
          <p className="text-center mt-5 text-gray-600">Don't have an account? <Link to="/signup" className="text-blue-500 font-semibold hover:underline">Sign Up</Link></p>
        </form>
        <div id="message"></div>
      </div>
    </div>
  );
};

export default Login;