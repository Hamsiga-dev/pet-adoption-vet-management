import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Lock, Mail, Eye, EyeOff, UserPlus, User, PawPrint } from "lucide-react";
import { FaFacebookF, FaGoogle, FaGithub } from 'react-icons/fa';
import api from '../config/api'; // Import the Axios instance
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function SignUpPage() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [avatar, setAvatar] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Image upload handler (Upload to imgBB and get URL)
  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (file) {
      const formData = new FormData();
      formData.append("image", file);

      try {
        const response = await api.post("https://api.imgbb.com/1/upload?key=11de4658f6b8ca8df0592a631b46a634", formData, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });
        setAvatar(response.data.data.url); // Get image URL from response
        setAvatarPreview(URL.createObjectURL(file)); // Show image preview
      } catch (err) {
        setError("Image upload failed. Please try again.");
      }
    }
  };

  const handleSignUp = async (e) => {
    e.preventDefault();
    setError("");

    // Simple form validation
    if (!name || !email || !password || !confirmPassword || !avatar) {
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

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await api.post('/auth/register', {
        name,
        email,
        password,
        avatar, // Send avatar URL from imgBB
      });

      // On success, navigate to login or dashboard
      navigate("/login");
    } catch (error) {
      setIsSubmitting(false);
      setError(error.response ? error.response.data.message : "Server Error");
    }
  };

  const handleSocialSignUp = (provider) => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      // navigate("/");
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
              <h3 className="font-semibold text-lg mb-2">Already a member?</h3>
              <p className="text-sm mb-4">Sign in to your account and start managing your pets!</p>
              <Link 
                to="/login" 
                className="inline-flex items-center justify-center w-full py-2 bg-white text-green-600 rounded-lg font-semibold hover:bg-green-50 transition-colors"
              >
                <UserPlus size={18} className="mr-2" />
                Sign In
              </Link>
            </div>
          </div>
        </div>

        {/* Right Side - Sign-Up Form */}
        <div className="w-full md:w-3/5 p-8 md:p-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-800">Create Your Account</h2>
            <p className="text-gray-600 mt-2">Get started by creating an account</p>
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

          {/* Sign-Up Form */}
          <form onSubmit={handleSignUp} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-gray-50 text-gray-800 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-colors"
                  placeholder="Enter your full name"
                />
              </div>
            </div>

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

            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-1">Confirm Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  id="confirmPassword"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full pl-10 pr-12 py-3 bg-gray-50 text-gray-800 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-colors"
                  placeholder="Confirm your password"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-green-600 transition-colors"
                  aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                >
                  {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            {/* Avatar Upload Section */}
            <div>
              <label htmlFor="avatar" className="block text-sm font-medium text-gray-700 mb-1">Profile Picture</label>
              <input
                type="file"
                id="avatar"
                onChange={handleImageUpload}
                className="w-full py-2 px-3 border rounded-md text-gray-700"
              />
              {avatarPreview && (
                <div className="mt-4 flex justify-center">
                  <img
                    src={avatarPreview}
                    alt="Avatar Preview"
                    className="w-24 h-24 rounded-full object-cover"
                  />
                </div>
              )}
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
                  Signing up...
                </div>
              ) : "Sign Up"}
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
              onClick={() => handleSocialSignUp('facebook')}
              disabled={isSubmitting}
              className="py-2.5 px-4 bg-blue-600 text-white rounded-lg flex items-center justify-center hover:bg-blue-700 disabled:opacity-50 transition-colors"
            >
              <FaFacebookF size={18} />
              <span className="ml-2 hidden md:inline">Facebook</span>
            </button>
            <button 
              onClick={() => handleSocialSignUp('google')}
              disabled={isSubmitting}
              className="py-2.5 px-4 bg-red-600 text-white rounded-lg flex items-center justify-center hover:bg-red-700 disabled:opacity-50 transition-colors"
            >
              <FaGoogle size={18} />
              <span className="ml-2 hidden md:inline">Google</span>
            </button>
            <button 
              onClick={() => handleSocialSignUp('github')}
              disabled={isSubmitting}
              className="py-2.5 px-4 bg-gray-800 text-white rounded-lg flex items-center justify-center hover:bg-gray-900 disabled:opacity-50 transition-colors col-span-2 md:col-span-1"
            >
              <FaGithub size={18} />
              <span className="ml-2 hidden md:inline">GitHub</span>
            </button>
          </div>

          <div className="text-center text-sm text-gray-600 pt-4 border-t border-gray-200">
            <p>By signing up, you agree to our <a href="/terms" className="text-teal-600 hover:underline">Terms of Service</a> and <a href="/privacy" className="text-teal-600 hover:underline">Privacy Policy</a></p>
          </div>
        </div>
      </div>
    </div>

    <Footer />
    </>
  );
}

