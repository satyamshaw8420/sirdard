import React, { useState, useEffect } from 'react';
import * as ReactRouterDOM from 'react-router-dom';
import { signInWithGoogle } from '../services/auth';
import { useAuth } from '../contexts/AuthContext';
import { ChevronLeft, ShieldCheck, AlertCircle } from 'lucide-react';
import { toast } from 'react-toastify';
import Confetti from 'react-confetti';

const { useNavigate, Link } = ReactRouterDOM;

const SignIn: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });
  const { login } = useAuth();

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleGoogleLogin = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await signInWithGoogle();
      const user = result.user;
      
      // Log the full user object as requested
      console.log("User successfully logged in:", user);
      
      // Save user to auth context
      login(user);
      
      // Show success toast
      toast.success(`Welcome, ${user.displayName || user.email}!`);
      
      // Show confetti for every login
      console.log('Showing confetti for login');
      setShowConfetti(true);
      console.log('Confetti state set to true');
      
      // Also add a simple visual indicator to confirm confetti is triggered
      console.log('Confetti should be visible now');
      
      // Hide confetti after 5 seconds
      setTimeout(() => {
        setShowConfetti(false);
        console.log('Confetti state set to false');
      }, 5000);
      
      // Delay navigation to allow confetti to show
      setTimeout(() => {
        // Navigate to homepage
        navigate('/');
      }, 1000);
    } catch (err: any) {
      console.error("Google Sign-In Error:", err);
      // Handle generic errors
      setError("Failed to sign in. Please try again.");
      toast.error("Failed to sign in. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-cyan-100 flex items-center justify-center p-4">
      {/* Confetti for login celebration */}
      {showConfetti && (
        <Confetti
          width={windowSize.width}
          height={windowSize.height}
          recycle={false}
          numberOfPieces={800}
          tweenDuration={12000}
          gravity={0.1}
          initialVelocityY={10}
          initialVelocityX={5}
          colors={['#FFD700', '#FFA500', '#FF6347', '#FF1493', '#00BFFF', '#32CD32', '#9370DB']}
          opacity={0.9}
          confettiSource={{ x: 0, y: 0, w: windowSize.width, h: 0 }}
          style={{ position: 'fixed', top: 0, left: 0, zIndex: 999999999 }}
        />
      )}
      
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-1/3 bg-gradient-to-r from-teal-600 to-cyan-700 rounded-b-3xl shadow-xl z-0"></div>
      
      <div className="relative z-10 w-full max-w-md">
        
        {/* Back Button */}
        <Link to="/" className="inline-flex items-center text-white/90 hover:text-white mb-6 transition-colors font-medium">
          <ChevronLeft className="w-5 h-5 mr-1" /> Back to Home
        </Link>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-white/20 backdrop-blur-sm">
          <div className="p-8">
            
            {/* Header */}
            <div className="text-center mb-8">
              <div className="flex justify-center mb-6">
                <div className="bg-gradient-to-br from-teal-500 to-cyan-600 p-3 rounded-2xl shadow-lg">
                  <img src="/travelease logo.png" alt="TravelEase" className="h-20 w-auto object-contain" />
                </div>
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome to TravelEase</h1>
              <p className="text-gray-600">Plan your next adventure with AI-powered ease</p>
            </div>

            {/* Error Message */}
            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-center flex items-center justify-center gap-2">
                <AlertCircle className="w-5 h-5 flex-shrink-0" /> 
                <span>{error}</span>
              </div>
            )}

            {/* Google Button */}
            <button
              onClick={handleGoogleLogin}
              disabled={loading}
              className="w-full flex items-center justify-center gap-4 bg-white border-2 border-gray-200 text-gray-800 font-bold py-4 px-6 rounded-xl hover:border-teal-300 hover:shadow-lg transition-all duration-300 active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed group relative overflow-hidden shadow-sm"
            >
              {loading ? (
                <div className="w-6 h-6 border-2 border-teal-300 border-t-teal-600 rounded-full animate-spin"></div>
              ) : (
                <>
                  <svg className="w-6 h-6" viewBox="0 0 24 24">
                    <path
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      fill="#4285F4"
                    />
                    <path
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      fill="#34A853"
                    />
                    <path
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                      fill="#FBBC05"
                    />
                    <path
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                      fill="#EA4335"
                    />
                  </svg>
                  <span className="text-lg">Continue with Google</span>
                </>
              )}
            </button>

            {/* Divider */}
            <div className="relative my-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200"></div>
              </div>
              <div className="relative flex justify-center">
                <span className="px-4 bg-white text-gray-500 text-sm">or continue with email</span>
              </div>
            </div>

            {/* Email Form */}
            <form className="space-y-4">
              <div className="space-y-2">
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
                <input 
                  id="email"
                  type="email" 
                  placeholder="your@email.com" 
                  className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all bg-gray-50 focus:bg-white shadow-sm"
                />
              </div>
              <button 
                type="button"
                className="w-full bg-gradient-to-r from-teal-600 to-cyan-700 text-white font-bold py-4 rounded-xl hover:from-teal-700 hover:to-cyan-800 transition-all duration-300 shadow-lg shadow-teal-500/20 hover:shadow-xl"
              >
                Continue
              </button>
            </form>

            <div className="mt-8 text-center">
              <p className="text-sm text-gray-600 flex items-center justify-center gap-2">
                <ShieldCheck className="w-4 h-4 text-teal-500" /> 
                Secure & encrypted login
              </p>
            </div>
          </div>
          
          {/* Footer of Card */}
          <div className="bg-gray-50 px-8 py-6 border-t border-gray-100 text-center">
            <p className="text-xs text-gray-500">
              By continuing, you agree to TravelEase's 
              <a href="#" className="underline hover:text-teal-600 mx-1">Terms of Service</a> 
              and 
              <a href="#" className="underline hover:text-teal-600 ml-1">Privacy Policy</a>.
            </p>
          </div>
        </div>
        
        {/* Additional Info */}
        <div className="mt-6 text-center">
          <p className="text-white/80 text-sm">© {new Date().getFullYear()} TravelEase. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
};

export default SignIn;