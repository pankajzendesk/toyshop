'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';
import Notification from '@/components/ui/Notification';

export default function AdminLoginPage() {
  const router = useRouter();
  const [isHydrated, setIsHydrated] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMsg, setNotificationMsg] = useState('');
  const [notificationType, setNotificationType] = useState<'success' | 'error'>('success');

  useEffect(() => {
    setIsHydrated(true);
    // Check if already logged in as admin
    const isAdmin = localStorage.getItem('isAdmin');
    if (isAdmin === 'true') {
      router.push('/admin');
    }
  }, [router]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Mock admin credentials
    setTimeout(() => {
      if (email === 'admin@toyshop.com' && password === 'admin123') {
        localStorage.setItem('isAdmin', 'true');
        setNotificationMsg('Admin login successful! Redirecting...');
        setNotificationType('success');
        setShowNotification(true);
        setTimeout(() => {
          router.push('/admin');
        }, 1500);
      } else {
        setNotificationMsg('Invalid admin credentials.');
        setNotificationType('error');
        setShowNotification(true);
      }
      setIsLoading(false);
    }, 1500);
  };

  if (!isHydrated) return null;

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 overflow-hidden">
      {/* Enhanced background decorations */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute -left-32 -top-32 h-[500px] w-[500px] rounded-full bg-gradient-to-br from-primary/30 to-blue-500/20 blur-3xl animate-pulse" />
        <div className="absolute -right-32 -bottom-32 h-[500px] w-[500px] rounded-full bg-gradient-to-br from-pink-400/20 to-purple-500/20 blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[300px] w-[300px] rounded-full bg-gradient-to-br from-cyan-300/10 to-emerald-400/10 blur-2xl animate-pulse delay-500" />

        {/* Floating geometric shapes */}
        <div className="absolute top-20 left-20 w-20 h-20 bg-white/20 rounded-full blur-sm animate-bounce delay-300" />
        <div className="absolute bottom-32 right-16 w-16 h-16 bg-primary/10 rounded-lg rotate-45 animate-pulse delay-700" />
        <div className="absolute top-1/3 right-1/4 w-12 h-12 bg-blue-400/20 rounded-full animate-ping delay-1000" />
      </div>

      <Notification
        message={notificationMsg}
        isVisible={showNotification}
        onClose={() => setShowNotification(false)}
        type={notificationType}
      />

      <div className="relative z-10 w-full max-w-5xl overflow-hidden rounded-3xl bg-white/80 backdrop-blur-2xl shadow-2xl border border-white/20 flex flex-col md:flex-row transform transition-all duration-500 hover:shadow-3xl">
        {/* Left Side - Enhanced Brand Section */}
        <div className="bg-gradient-to-br from-primary via-blue-600 to-indigo-700 p-12 text-white md:w-1/2 flex flex-col justify-between relative overflow-hidden">
          {/* Animated background pattern */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.3)_1px,transparent_0)] bg-[length:20px_20px] animate-pulse" />
          </div>

          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/30" />

          <div className="relative z-10 animate-fade-in-up">
            {/* Enhanced logo section */}
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-xl mb-8 shadow-2xl border border-white/30 hover:scale-105 transition-transform duration-300">
              <Icon name="ShieldCheckIcon" size={32} className="text-white drop-shadow-lg" />
            </div>

            <h1 className="font-heading text-5xl font-bold mb-6 tracking-tight leading-tight">
              Admin Portal
            </h1>
            <p className="text-blue-100 text-xl leading-relaxed mb-8 opacity-90">
              Welcome back, administrator. Manage your products, orders, and shop settings from one central, secure dashboard.
            </p>

            {/* Feature highlights */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-blue-100/90">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium">Real-time analytics & insights</span>
              </div>
              <div className="flex items-center gap-3 text-blue-100/90">
                <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse delay-300"></div>
                <span className="text-sm font-medium">Advanced inventory management</span>
              </div>
              <div className="flex items-center gap-3 text-blue-100/90">
                <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse delay-500"></div>
                <span className="text-sm font-medium">Secure multi-user access</span>
              </div>
            </div>
          </div>

          <div className="relative z-10 mt-12 md:mt-0">
            <div className="flex items-center gap-3 text-sm text-blue-100/80">
              <div className="h-2 w-2 rounded-full bg-green-400 animate-pulse"></div>
              <span className="font-semibold">Secure SSL Encrypted</span>
              <div className="h-2 w-2 rounded-full bg-blue-400 animate-pulse delay-300 ml-2"></div>
              <span className="font-semibold">Admin Only Access</span>
            </div>
          </div>

          {/* Enhanced decorative elements */}
          <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/2 w-80 h-80 border-[40px] border-white/5 rounded-full blur-3xl animate-spin-slow"></div>
          <div className="absolute bottom-10 right-10 w-24 h-24 bg-white/10 rounded-full blur-xl animate-bounce delay-1000"></div>
        </div>

        {/* Right Side - Enhanced Login Form */}
        <div className="p-12 md:w-1/2 flex flex-col justify-center bg-white/90 backdrop-blur-sm">
          <div className="mb-10 animate-fade-in-up delay-200">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">Sign In</h2>
            <p className="text-gray-600 text-base leading-relaxed">Please enter your administrator credentials to access the dashboard.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6 animate-fade-in-up delay-300">
            <div className="space-y-2">
              <label htmlFor="email" className="block text-sm font-bold text-gray-800 tracking-wide">
                Email Address
              </label>
              <div className="relative group">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400 group-focus-within:text-primary group-focus-within:scale-110 transition-all duration-200">
                  <Icon name="EnvelopeIcon" size={20} />
                </div>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-2xl border-2 border-gray-200 bg-white/70 backdrop-blur-sm py-4 pl-12 pr-4 text-base text-gray-900 placeholder-gray-500 focus:border-primary focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary/20 focus:shadow-xl transition-all duration-300 hover:border-gray-300"
                  placeholder="admin@toyshop.com"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="block text-sm font-bold text-gray-800 tracking-wide">
                  Password
                </label>
                <Link href="#" className="text-sm font-semibold text-primary hover:text-primary/80 transition-colors hover:underline">
                  Forgot password?
                </Link>
              </div>
              <div className="relative group">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400 group-focus-within:text-primary group-focus-within:scale-110 transition-all duration-200">
                  <Icon name="LockClosedIcon" size={20} />
                </div>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-2xl border-2 border-gray-200 bg-white/70 backdrop-blur-sm py-4 pl-12 pr-4 text-base text-gray-900 placeholder-gray-500 focus:border-primary focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary/20 focus:shadow-xl transition-all duration-300 hover:border-gray-300"
                  placeholder="••••••••••••"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="mt-4 w-full transform rounded-2xl bg-gradient-to-r from-primary to-blue-600 py-4 text-base font-bold text-white shadow-xl shadow-primary/40 ring-offset-2 transition-all duration-300 hover:from-primary/90 hover:to-blue-600/90 hover:shadow-2xl hover:shadow-primary/50 focus:outline-none focus:ring-4 focus:ring-primary/30 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:transform-none active:scale-[0.98] group"
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-3">
                  <svg className="h-5 w-5 animate-spin text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Authenticating...
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  Sign In to Dashboard
                  <Icon name="ArrowRightIcon" size={20} className="transition-transform group-hover:translate-x-1" />
                </span>
              )}
            </button>
          </form>

          <div className="mt-10 text-center animate-fade-in-up delay-500">
            <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
              <div className="w-8 h-px bg-gray-300"></div>
              <span>Secure Admin Access</span>
              <div className="w-8 h-px bg-gray-300"></div>
            </div>
            <p className="text-xs text-gray-400 mt-4">
              &copy; {new Date().getFullYear()} {process.env.NEXT_PUBLIC_SHOP_NAME || 'ToyShop'}. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
