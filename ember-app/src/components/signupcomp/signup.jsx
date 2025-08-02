import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { showSuccess, showError } from '../../utils/sweetAlert';

const Signup = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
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

  const validateForm = () => {
    if (formData.name.trim().length < 2) {
      showError('Name must be at least 2 characters long');
      return false;
    }
    if (!formData.email.includes('@')) {
      showError('Please enter a valid email address');
      return false;
    }
    if (formData.password.length < 6) {
      showError('Password must be at least 6 characters long');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // ✅ Validate form before submitting
    if (!validateForm()) return;
    
    setLoading(true);

    try {
      const res = await axios.post('http://localhost:5000/api/Auth/signup', formData);
      
      console.log('Signup successful:', res.data); // Debug log
      showSuccess(res.data.message || 'Account created successfully!');
      
      // ✅ Clear form after successful signup
      setFormData({ name: '', email: '', password: '' });

      setTimeout(() => {
        navigate('/login');
      }, 2000);
    } catch (error) {
      console.error('Signup error:', error);
      
      // ✅ Better error handling
      const errorMessage = error?.response?.data?.message || 
                          error?.response?.data?.error || 
                          'Signup failed. Please try again.';
      showError(errorMessage);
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
          alt="Signup Illustration"
          className="w-3/4 max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg xl:max-w-xl object-contain"
        />
      </div>

      {/* Signup Form */}
      <form
        onSubmit={handleSubmit}
        className="w-full md:w-1/2 max-w-md bg-white border-2 border-[#0081A7] rounded-xl shadow-lg px-8 py-10"
      >
        <h2 className="text-2xl font-bold text-center mb-6">SIGN UP</h2>

        <div className="mb-4">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full px-4 py-2 bg-[#ffdaba] border border-[#0081A7] rounded-full outline-none focus:ring-2 focus:ring-[#0081A7] focus:border-transparent"
            required
            minLength="2"
          />
        </div>
        <div className="mb-4">
          <input
            type="email"
            name="email"
            placeholder="Email address"
            value={formData.email}
            onChange={handleChange}
            className="w-full px-4 py-2 bg-[#ffdaba] border border-[#0081A7] rounded-full outline-none focus:ring-2 focus:ring-[#0081A7] focus:border-transparent"
            required
          />
        </div>
        <div className="mb-6">
          <input
            type="password"
            name="password"
            placeholder="Password (min 6 characters)"
            value={formData.password}
            onChange={handleChange}
            className="w-full px-4 py-2 bg-[#ffdaba] border border-[#0081A7] rounded-full outline-none focus:ring-2 focus:ring-[#0081A7] focus:border-transparent"
            required
            minLength="6"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-[#0081A7] text-white py-2 rounded-full hover:bg-[#006b8c] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Creating Account...' : 'Sign Up'}
        </button>

        <div className="mt-4 flex justify-between text-sm text-gray-600">
          <a href="/login" className="hover:underline">Already have an account?</a>
          <a href="/help" className="hover:underline">Need help?</a>
        </div>
      </form>
    </div>
  );
};

export default Signup;