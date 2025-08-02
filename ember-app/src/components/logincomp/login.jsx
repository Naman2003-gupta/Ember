import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { showSuccess, showError } from '../../utils/sweetAlert';

const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await axios.post('http://localhost:5000/api/Auth/login', formData);
      
      console.log('Login response:', res.data); // Debug
      
      // ✅ CRITICAL FIX: Store the JWT token in localStorage
      if (res.data.token) {
        localStorage.setItem('token', res.data.token);
        console.log('Token stored successfully'); // Debug
      } else {
        console.error('No token received from server');
        showError('Authentication failed - no token received');
        setLoading(false);
        return;
      }
      
      showSuccess(res.data.message || 'Login successful!');
      
      setTimeout(() => {
        navigate('/dashboard');
      }, 1500);
    } catch (error) {
      console.error('Login error:', error);
      showError(error?.response?.data?.message || 'Login failed!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row items-center justify-center bg-[#fdfcdc] px-4 py-10 gap-10">
      {/* Image Section */}
      <div className="w-full md:w-1/2 flex justify-center">
        <img
          src="animations/gifvideo.gif"
          alt="Login Illustration"
          className="w-3/4 max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg xl:max-w-xl object-contain"
        />
      </div>

      {/* Login Form */}
      <form
        onSubmit={handleSubmit}
        className="w-full md:w-1/2 max-w-md bg-white border-2 border-[#0081A7] rounded-xl shadow-lg px-8 py-10"
      >
        <h2 className="text-2xl font-bold text-center mb-6">LOG IN</h2>

        <div className="mb-4">
          <input
            type="email"
            name="email"
            placeholder="Email address"
            value={formData.email}
            onChange={handleChange}
            className="w-full px-4 py-2 bg-[#ffdaba] border border-[#0081A7] rounded-full outline-none focus:ring-2 focus:ring-[#0081A7]"
            required
          />
        </div>
        <div className="mb-6">
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="w-full px-4 py-2 bg-[#ffdaba] border border-[#0081A7] rounded-full outline-none focus:ring-2 focus:ring-[#0081A7]"
            required
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-[#0081A7] text-white py-2 rounded-full hover:bg-[#006b8c] transition-all disabled:opacity-50"
        >
          {loading ? 'Logging in...' : 'Log In'}
        </button>

        <div className="mt-4 flex justify-between text-sm text-gray-600">
          <a href="/signup" className="hover:underline">Create an account</a>
          <a href="#" className="hover:underline">Forgot password?</a>
        </div>
      </form>
    </div>
  );
};

export default Login;