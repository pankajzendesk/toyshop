'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuth } from '@/app/providers/AuthProvider';
import { loginUser } from '@/app/actions';

export default function DeliveryLoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [isHydrated, setIsHydrated] = useState(false);

  // Validate redirectTo to prevent open redirects - only allow internal paths
  const validateRedirectUrl = (url: string): boolean => {
    if (!url) return false;
    // Only allow relative paths that start with /
    if (!url.startsWith('/')) return false;
    // Prevent redirects to other apps or external sites
    const allowedPaths = ['/'];
    return allowedPaths.some(path => url.startsWith(path));
  };

  const redirectToParam = searchParams.get('redirectTo');
  const redirectTo = validateRedirectUrl(redirectToParam) ? redirectToParam : '/';
  const role = searchParams.get('role') || 'delivery_champion';

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const user = await loginUser(email, password);
      console.log('✅ Login successful:', user);
      login(user);
      
      // Wait a tick to ensure localStorage is written and context is updated
      await new Promise(resolve => setTimeout(resolve, 100));
      
      const redirect = decodeURIComponent(redirectTo);
      router.push(redirect);
    } catch (err) {
      console.error('❌ Login failed:', err);
      setError(err instanceof Error ? err.message : 'Invalid credentials. Please try again.');
      setIsLoading(false);
    }
  };

  if (!isHydrated) return null;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-green-50">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-3xl font-bold text-center mb-2">Delivery Champion</h1>
          <p className="text-gray-600 text-center mb-8">Sign in to manage deliveries</p>

          {error && (
            <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded text-red-700">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                required
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-2 rounded-lg transition disabled:opacity-50"
            >
              {isLoading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
