import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Lock, Mail, Eye, EyeOff, PawPrint, UserPlus } from "lucide-react";
import { FaFacebookF, FaGoogle, FaGithub } from 'react-icons/fa';
import api from '../config/api';
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function LoginPage() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Handle Login Request to Backend
  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    // Simple form validation
    if (!email || !password) {
      setError("Please fill in all fields.");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setError("Please enter a valid email.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setIsSubmitting(true);

    try {
      // Use the axios instance to make the request
      const response = await api.post('/auth/login', {
        email,
        password,
      });

      // Store the token in localStorage or cookies
      localStorage.setItem("token", response.data.token);

      // Redirect to dashboard on success
      navigate("/");
    } catch (error) {
      setIsSubmitting(false);
      setError(error.response ? error.response.data.message : "Server Error");
    }
  };

  const handleSocialLogin = (provider) => {
    // Simulate social login (this can be extended with actual logic)
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      // navigate("/dashboard");
    }, 1500);
  };

  return (
    <>

    <Navbar />

    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-green-100 p-4">
      <div className="flex flex-col md:flex-row w-full max-w-4xl bg-white rounded-2xl shadow-2xl overflow-hidden">
        {/* Left Side - Branding */}
        <div className="w-full md:w-2/5 bg-gradient-to-br from-green-600 to-green-500 text-white p-8 flex flex-col justify-center items-center">
          <div className="text-center mb-8">
            <div className="flex justify-center items-center mb-4">
              <PawPrint className="h-12 w-12 mr-2" fill="currentColor" />
              <h1 className="text-4xl font-bold">Pawpal+</h1>
            </div>
            <p className="text-green-100 mt-2 text-lg">
              Your trusted platform for pet adoption and vet care management
            </p>
          </div>

          <div className="mt-8 w-full max-w-xs">
            <div className="bg-white/20 p-4 rounded-lg mb-4">
              <h3 className="font-semibold text-lg mb-2">New to PetCare?</h3>
              <p className="text-sm mb-4">Sign up today and get access to exclusive pet care resources and community support.</p>
              <Link
                to="/signup"
                className="inline-flex items-center justify-center w-full py-2 bg-white text-green-600 rounded-lg font-semibold hover:bg-green-50 transition-colors"
              >
                <UserPlus size={18} className="mr-2" />
                Create Account
              </Link>
            </div>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="w-full md:w-3/5 p-8 md:p-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-800">Welcome Back</h2>
            <p className="text-gray-600 mt-2">Sign in to your PetCare account</p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-3 bg-red-100 text-red-700 rounded-lg text-sm border border-red-200 flex items-center">
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              {error}
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-gray-50 text-gray-800 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-colors"
                  placeholder="Enter your email"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-12 py-3 bg-gray-50 text-gray-800 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-colors"
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-green-600 transition-colors"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 focus:outline-none disabled:opacity-50"
            >
              {isSubmitting ? (
                <div className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Logging in...
                </div>
              ) : "Login"}
            </button>
          </form>

          {/* Divider */}
          <div className="relative flex items-center my-8">
            <div className="flex-grow border-t border-gray-300"></div>
            <span className="flex-shrink mx-4 text-gray-500 text-sm">Or continue with</span>
            <div className="flex-grow border-t border-gray-300"></div>
          </div>

          {/* Social Login Options */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
            <button
              onClick={() => handleSocialLogin('facebook')}
              disabled={isSubmitting}
              className="py-2.5 px-4 bg-blue-600 text-white rounded-lg flex items-center justify-center hover:bg-blue-700 disabled:opacity-50 transition-colors"
            >
              <FaFacebookF size={18} />
              <span className="ml-2 hidden md:inline">Facebook</span>
            </button>
            <button
              onClick={() => handleSocialLogin('google')}
              disabled={isSubmitting}
              className="py-2.5 px-4 bg-red-600 text-white rounded-lg flex items-center justify-center hover:bg-red-700 disabled:opacity-50 transition-colors"
            >
              <FaGoogle size={18} />
              <span className="ml-2 hidden md:inline">Google</span>
            </button>
            <button
              onClick={() => handleSocialLogin('github')}
              disabled={isSubmitting}
              className="py-2.5 px-4 bg-gray-800 text-white rounded-lg flex items-center justify-center hover:bg-gray-900 disabled:opacity-50 transition-colors col-span-2 md:col-span-1"
            >
              <FaGithub size={18} />
              <span className="ml-2 hidden md:inline">GitHub</span>
            </button>
          </div>

          <div className="text-center text-sm text-gray-600 pt-4 border-t border-gray-200">
            <p>By signing in, you agree to our <a href="/terms" className="text-teal-600 hover:underline">Terms of Service</a> and <a href="/privacy" className="text-teal-600 hover:underline">Privacy Policy</a></p>
          </div>
        </div>
      </div>
    </div>

    <Footer />

    </>
  );
}
