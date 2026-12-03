'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import { signIn } from 'next-auth/react';
import {
  FiUser,
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff,
  FiAlertCircle,
  FiCheck,
  FiArrowRight,
  FiCheckCircle,
} from 'react-icons/fi';
import ShowroomLoader from '@/components/ShowroomLoader';
import logo from '../../../public/images/logo.svg';
import google from '../../../public/images/google.svg';

const SignupPage = () => {
  const router = useRouter();

  const [user, setUser] = useState({
    username: '',
    email: '',
    role: 'customer',
    password: '',
  });
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(true);
  const [show, setShow] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Password Strength Evaluation
  const getPasswordStrength = (pass) => {
    if (!pass) return { label: '', color: 'bg-neutral-700', width: 'w-0' };
    let score = 0;
    if (pass.length >= 6) score++;
    if (pass.length >= 8 && /\d/.test(pass)) score++;
    if (pass.length >= 10 && /[!@#$%^&*(),.?":{}|<>]/.test(pass)) score++;

    if (score === 1) return { label: 'Weak', color: 'bg-red-500', width: 'w-1/3' };
    if (score === 2) return { label: 'Fair', color: 'bg-amber-500', width: 'w-2/3' };
    return { label: 'Strong', color: 'bg-emerald-500', width: 'w-full' };
  };

  const strength = getPasswordStrength(user.password);
  const passwordsMatch =
    confirmPassword.length > 0 && user.password === confirmPassword;
  const passwordsMismatch =
    confirmPassword.length > 0 && user.password !== confirmPassword;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    if (user.username.trim().length < 3) {
      setErrorMessage('Full name must be at least 3 characters.');
      return;
    }

    if (!user.email.includes('@')) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    if (user.password.length < 6) {
      setErrorMessage('Password must be at least 6 characters long.');
      return;
    }

    if (user.password !== confirmPassword) {
      setErrorMessage('Passwords do not match. Please verify your credentials.');
      return;
    }

    if (!agreeTerms) {
      setErrorMessage('Please agree to the Terms of Service to create your account.');
      return;
    }

    setIsLoading(true);

    try {
      // 1. Create account on backend
      await axios.post('/api/users/signup', {
        username: user.username.trim(),
        email: user.email.trim().toLowerCase(),
        role: user.role || 'customer',
        password: user.password,
      });

      // 2. Automatically log the user in via NextAuth
      const result = await signIn('credentials', {
        email: user.email.trim().toLowerCase(),
        password: user.password,
        redirect: false,
      });

      if (result?.error) {
        router.push('/auth/login');
        return;
      }

      router.push('/carlist');
    } catch (err) {
      setIsLoading(false);
      const apiError =
        err.response?.data?.error ||
        'Registration could not be completed. Please try again.';
      setErrorMessage(apiError);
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
          text="CREATING ACCOUNT..."
          subtext="Setting up your CarEase account"
        />
      )}

      {/* Main Container */}
      <div className="max-w-5xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 rounded-2xl border border-white/10 bg-[#121316] shadow-2xl overflow-hidden relative z-10">
        
        {/* Left Column: Automotive Showcase (Desktop) */}
        <div className="lg:col-span-6 p-8 lg:p-10 hidden lg:flex flex-col justify-between border-r border-white/10 bg-gradient-to-br from-[#16181d] to-[#0f1013]">
          <div>
            <span className="text-xs font-semibold tracking-wider text-[#E11D48] uppercase">
              Join CarEase
            </span>

            <h2 className="text-3xl font-extrabold text-white mt-3 leading-snug">
              A smarter way to explore and compare cars.
            </h2>
            <p className="text-sm text-neutral-400 mt-3 leading-relaxed">
              Create your free account to unlock side-by-side vehicle comparisons, save custom showdowns, and track performance specs.
            </p>
          </div>

          {/* Clean Car Graphic with Floor Shadow */}
          <div className="my-6">
            <div className="mx-auto max-w-[420px]">
              <Image
                src="/images/McLaren-720S-Spider.png"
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
                <strong className="text-white font-medium">Side-by-Side Comparisons:</strong> Compare specs, fuel economy, safety, and dimensions head-to-head.
              </p>
            </div>
            <div className="flex items-start gap-3">
              <FiCheckCircle className="w-4 h-4 text-[#E11D48] mt-0.5 flex-shrink-0" />
              <p className="text-xs text-neutral-300">
                <strong className="text-white font-medium">Saved Matchups:</strong> Bookmark custom vehicle showdowns and access them anytime across your devices.
              </p>
            </div>
            <div className="flex items-start gap-3">
              <FiCheckCircle className="w-4 h-4 text-[#E11D48] mt-0.5 flex-shrink-0" />
              <p className="text-xs text-neutral-300">
                <strong className="text-white font-medium">100% Free:</strong> No hidden subscription fees or credit card required.
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Registration Form */}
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
              Create an account
            </h1>
            <p className="text-xs sm:text-sm text-neutral-400 mt-1">
              Get started with your free CarEase account.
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

          {/* Google Quick Sign-Up */}
          <div className="flex flex-col gap-4 mb-5">
            <button
              type="button"
              disabled={isLoading}
              onClick={handleGoogleSignIn}
              className="flex items-center justify-center gap-3 w-full py-2.5 px-4 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20 text-white font-medium text-sm transition-all active:scale-[0.99] disabled:opacity-50"
            >
              <Image src={google} width={20} height={20} alt="Google" />
              <span>Sign up with Google</span>
            </button>

            {/* Clean Divider */}
            <div className="relative flex items-center justify-center">
              <div className="border-t border-white/10 w-full" />
              <span className="bg-[#121316] px-3 text-[11px] font-medium uppercase tracking-wider text-neutral-500 absolute">
                or register with email
              </span>
            </div>
          </div>

          {/* Registration Form */}
          <form className="flex flex-col gap-3.5" onSubmit={handleSubmit}>
            {/* Full Name */}
            <div>
              <label className="block text-xs font-semibold text-neutral-300 mb-1">
                Full Name
              </label>
              <div className="relative">
                <FiUser className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500 w-4 h-4 pointer-events-none" />
                <input
                  value={user.username}
                  type="text"
                  required
                  disabled={isLoading}
                  autoComplete="name"
                  placeholder="Enter your name"
                  className="w-full h-11 bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 text-sm text-white placeholder-neutral-500 outline-none focus:border-[#E11D48] focus:ring-1 focus:ring-[#E11D48] transition-all disabled:opacity-50"
                  onChange={(e) => setUser({ ...user, username: e.target.value })}
                />
              </div>
            </div>

            {/* Email Address */}
            <div>
              <label className="block text-xs font-semibold text-neutral-300 mb-1">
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

            {/* Password */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-semibold text-neutral-300">
                  Password
                </label>
                {strength.label && (
                  <span className="text-[10px] uppercase font-bold text-neutral-400">
                    Strength: <strong className="text-white">{strength.label}</strong>
                  </span>
                )}
              </div>
              <div className="relative">
                <FiLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500 w-4 h-4 pointer-events-none" />
                <input
                  value={user.password}
                  type={show ? 'text' : 'password'}
                  required
                  disabled={isLoading}
                  autoComplete="new-password"
                  placeholder="At least 6 characters"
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

              {/* Password Strength Line */}
              {user.password.length > 0 && (
                <div className="w-full bg-white/10 h-1 rounded-full mt-1.5 overflow-hidden">
                  <div
                    className={`h-full ${strength.color} ${strength.width} transition-all duration-300`}
                  />
                </div>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-semibold text-neutral-300">
                  Confirm Password
                </label>
                {passwordsMatch && (
                  <span className="text-xs font-medium text-emerald-400 flex items-center gap-1">
                    <FiCheck className="w-3.5 h-3.5" /> Passwords match
                  </span>
                )}
                {passwordsMismatch && (
                  <span className="text-xs font-medium text-amber-400 flex items-center gap-1">
                    <FiAlertCircle className="w-3.5 h-3.5" /> Passwords do not match
                  </span>
                )}
              </div>
              <div className="relative">
                <FiLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500 w-4 h-4 pointer-events-none" />
                <input
                  value={confirmPassword}
                  type={show ? 'text' : 'password'}
                  required
                  disabled={isLoading}
                  autoComplete="new-password"
                  placeholder="Confirm your password"
                  className="w-full h-11 bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 text-sm text-white placeholder-neutral-500 outline-none focus:border-[#E11D48] focus:ring-1 focus:ring-[#E11D48] transition-all disabled:opacity-50"
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
              </div>
            </div>

            {/* Terms and Privacy Checkbox */}
            <div className="pt-0.5">
              <label className="flex items-start gap-2.5 cursor-pointer select-none text-xs text-neutral-400">
                <input
                  type="checkbox"
                  checked={agreeTerms}
                  onChange={(e) => setAgreeTerms(e.target.checked)}
                  className="w-3.5 h-3.5 rounded bg-white/5 border-white/20 text-[#E11D48] accent-[#E11D48] cursor-pointer mt-0.5"
                />
                <span className="leading-snug">
                  I agree to the CarEase terms of service and community guidelines.
                </span>
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="mt-2 w-full h-11 bg-gradient-to-r from-red-600 to-[#E11D48] hover:from-red-500 hover:to-rose-600 text-white font-semibold rounded-xl shadow-md shadow-red-950/40 active:scale-[0.99] transition-all duration-150 flex items-center justify-center gap-2 text-sm disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              {isLoading ? (
                <span>Creating Account...</span>
              ) : (
                <>
                  <span>Create Account</span>
                  <FiArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Switch to Login */}
          <div className="mt-6 pt-5 border-t border-white/10 text-center text-xs text-neutral-400">
            <span>Already have an account? </span>
            <Link
              href="/auth/login"
              className="font-semibold text-white hover:text-[#E11D48] transition-colors"
            >
              Sign In
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
};

export default SignupPage;
