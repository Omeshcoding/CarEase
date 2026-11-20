'use client';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { signIn } from 'next-auth/react';
import {
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff,
  FiAlertCircle,
  FiArrowRight,
  FiCheckCircle,
  FiHelpCircle,
} from 'react-icons/fi';
import ShowroomLoader from '@/components/ShowroomLoader';
import logo from '../../../public/images/logo.svg';
import google from '../../../public/images/google.svg';

const LoginPage = () => {
  const router = useRouter();

  const [user, setUser] = useState({
    email: '',
    password: '',
  });
  const [show, setShow] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [showForgotModal, setShowForgotModal] = useState(false);

  useEffect(() => {
    router.prefetch('/carlist');
  }, [router]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    if (!user.email || !user.password) {
      setErrorMessage('Please enter both your email and password.');
      return;
    }

    setIsLoading(true);

    try {
      const result = await signIn('credentials', {
        email: user.email.trim().toLowerCase(),
        password: user.password,
        redirect: false,
      });

      if (result?.error) {
        setIsLoading(false);
        setErrorMessage('Invalid email or password. Please verify your credentials.');
        return;
      }

      // Check if user was trying to access a specific page before login
      try {
        const redirectTo = sessionStorage.getItem('redirectAfterLogin');
        if (redirectTo) {
          sessionStorage.removeItem('redirectAfterLogin');
          router.push(redirectTo);
        } else {
          router.push('/carlist');
        }
      } catch (_) {
        router.push('/carlist');
      }
    } catch (err) {
      setIsLoading(false);
      setErrorMessage('Unable to connect to the server. Please try again.');
    }
  };

  const handleGoogleSignIn = () => {
    setIsLoading(true);
    signIn('google');
  };

  return (
    <section className="bg-[#0b0c0e] min-h-screen text-white pt-24 sm:pt-28 pb-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center relative">
      {/* Loading Overlay */}
      {isLoading && (
        <ShowroomLoader
          text="SIGNING IN..."
          subtext="Loading your CarEase account"
        />
      )}

      {/* Forgot Password Assistance Modal */}
      {showForgotModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
          <div className="bg-[#15171c] border border-white/10 rounded-2xl max-w-md w-full p-6 sm:p-8 shadow-2xl relative">
            <div className="w-10 h-10 rounded-lg bg-red-950/40 border border-[#E11D48]/30 text-[#E11D48] flex items-center justify-center mb-4 text-lg">
              <FiHelpCircle />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Reset Password</h3>
            <p className="text-sm text-neutral-400 mb-6 leading-relaxed">
              Automated password reset will be available in our upcoming update. In the meantime, our support team can help you reset your credentials:
            </p>
            <div className="bg-white/5 border border-white/10 rounded-xl p-3.5 mb-6 text-center">
              <a
                href="mailto:support@carease.com?subject=CarEase%20Password%20Reset%20Request"
                className="text-[#E11D48] hover:text-red-400 font-semibold text-sm transition-colors"
              >
                support@carease.com
              </a>
            </div>
            <button
              type="button"
              onClick={() => setShowForgotModal(false)}
              className="w-full bg-white/10 hover:bg-white/15 text-white font-medium py-2.5 rounded-xl transition-all text-sm"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Main Container */}
      <div className="max-w-5xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 rounded-2xl border border-white/10 bg-[#121316] shadow-2xl overflow-hidden relative z-10">
        
        {/* Left Column: Automotive Showcase (Desktop) */}
        <div className="lg:col-span-6 p-8 lg:p-10 hidden lg:flex flex-col justify-between border-r border-white/10 bg-gradient-to-br from-[#16181d] to-[#0f1013]">
          <div>
            <span className="text-xs font-semibold tracking-wider text-[#E11D48] uppercase">
              CarEase Comparison Hub
            </span>

            <h2 className="text-3xl font-extrabold text-white mt-3 leading-snug">
              Compare specs, analyze data, and decide with clarity.
            </h2>
            <p className="text-sm text-neutral-400 mt-3 leading-relaxed">
              Access your saved vehicle showdowns, customize side-by-side spec sheets, and track automotive performance in one place.
            </p>
          </div>

          {/* Clean Car Graphic with Floor Shadow */}
          <div className="my-6">
            <div className="mx-auto max-w-[420px]">
              <Image
                src="/images/Lamborghini Revuelto.png"
                alt="CarEase Vehicle Showcase"
                width={500}
                height={260}
                priority
                className="w-full h-auto object-contain"
              />
              <div className="w-[80%] h-3.5 bg-black/80 blur-lg rounded-[100%] mx-auto mt-[-8px]" />
            </div>
          </div>

          {/* Clean Value Propositions */}
          <div className="space-y-3 pt-6 border-t border-white/10">
            <div className="flex items-start gap-3">
              <FiCheckCircle className="w-4 h-4 text-[#E11D48] mt-0.5 flex-shrink-0" />
              <p className="text-xs text-neutral-300">
                <strong className="text-white font-medium">Side-by-Side Comparisons:</strong> Evaluate horsepower, fuel economy, safety, and dimensions head-to-head.
              </p>
            </div>
            <div className="flex items-start gap-3">
              <FiCheckCircle className="w-4 h-4 text-[#E11D48] mt-0.5 flex-shrink-0" />
              <p className="text-xs text-neutral-300">
                <strong className="text-white font-medium">Saved Matchups:</strong> Bookmark custom vehicle showdowns and access them anytime across your devices.
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Clean Form HUD */}
        <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12 flex flex-col justify-center bg-[#121316]">
          {/* Logo & Headline */}
          <div className="mb-6">
            <Link href="/" className="inline-block mb-3">
              <Image
                src={logo}
                width={80}
                height={80}
                alt="CarEase Logo"
                className="hover:opacity-85 transition-opacity"
              />
            </Link>
            <h1 className="text-2xl font-bold text-white tracking-tight">
              Welcome back
            </h1>
            <p className="text-xs sm:text-sm text-neutral-400 mt-1">
              Sign in to access your saved comparisons and preferences.
            </p>
          </div>

          {/* Error Alert Banner */}
          {errorMessage && (
            <div className="mb-5 bg-red-950/40 border border-red-500/40 text-red-200 text-xs sm:text-sm p-3 rounded-xl flex items-start gap-2.5">
              <FiAlertCircle className="w-4 h-4 text-[#E11D48] flex-shrink-0 mt-0.5" />
              <div className="flex-1 leading-snug">{errorMessage}</div>
              <button
                type="button"
                onClick={() => setErrorMessage('')}
                className="text-neutral-400 hover:text-white transition-colors"
                aria-label="Dismiss error"
              >
                ✕
              </button>
            </div>
          )}

          {/* Google Quick Sign-In */}
          <div className="flex flex-col gap-4 mb-5">
            <button
              type="button"
              disabled={isLoading}
              onClick={handleGoogleSignIn}
              className="flex items-center justify-center gap-3 w-full py-2.5 px-4 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20 text-white font-medium text-sm transition-all active:scale-[0.99] disabled:opacity-50"
            >
              <Image src={google} width={20} height={20} alt="Google" />
              <span>Continue with Google</span>
            </button>

            {/* Clean Divider */}
            <div className="relative flex items-center justify-center">
              <div className="border-t border-white/10 w-full" />
              <span className="bg-[#121316] px-3 text-[11px] font-medium uppercase tracking-wider text-neutral-500 absolute">
                or sign in with email
              </span>
            </div>
          </div>

          {/* Login Form */}
          <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
            {/* Email Field */}
            <div>
              <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <FiMail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500 w-4 h-4 pointer-events-none" />
                <input
                  value={user.email}
                  type="email"
                  required
                  disabled={isLoading}
                  autoComplete="email"
                  placeholder="name@example.com"
                  className="w-full h-11 bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 text-sm text-white placeholder-neutral-500 outline-none focus:border-[#E11D48] focus:ring-1 focus:ring-[#E11D48] transition-all disabled:opacity-50"
                  onChange={(e) => setUser({ ...user, email: e.target.value })}
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
                Password
              </label>
              <div className="relative">
                <FiLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500 w-4 h-4 pointer-events-none" />
                <input
                  value={user.password}
                  type={show ? 'text' : 'password'}
                  required
                  disabled={isLoading}
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  className="w-full h-11 bg-white/5 border border-white/10 rounded-xl pl-10 pr-10 text-sm text-white placeholder-neutral-500 outline-none focus:border-[#E11D48] focus:ring-1 focus:ring-[#E11D48] transition-all disabled:opacity-50"
                  onChange={(e) => setUser({ ...user, password: e.target.value })}
                />
                <button
                  type="button"
                  tabIndex={-1}
                  aria-label={show ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-white transition-colors p-1"
                  onClick={() => setShow(!show)}
                >
                  {show ? <FiEyeOff className="w-4 h-4" /> : <FiEye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Remember Me & Forgot Password Row */}
            <div className="flex items-center justify-between text-xs text-neutral-400 pt-0.5">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-3.5 h-3.5 rounded bg-white/5 border-white/20 text-[#E11D48] accent-[#E11D48] cursor-pointer"
                />
                <span>Remember me</span>
              </label>

              <button
                type="button"
                onClick={() => setShowForgotModal(true)}
                className="text-neutral-400 hover:text-[#E11D48] transition-colors focus:outline-none"
              >
                Forgot password?
              </button>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="mt-2 w-full h-11 bg-gradient-to-r from-red-600 to-[#E11D48] hover:from-red-500 hover:to-rose-600 text-white font-semibold rounded-xl shadow-md shadow-red-950/40 active:scale-[0.99] transition-all duration-150 flex items-center justify-center gap-2 text-sm disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              {isLoading ? (
                <span>Signing in...</span>
              ) : (
                <>
                  <span>Sign In</span>
                  <FiArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Switch to Register */}
          <div className="mt-8 pt-6 border-t border-white/10 text-center text-xs text-neutral-400">
            <span>Don&apos;t have an account? </span>
            <Link
              href="/auth/signup"
              className="font-semibold text-white hover:text-[#E11D48] transition-colors"
            >
              Create a free account
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
};

export default LoginPage;
