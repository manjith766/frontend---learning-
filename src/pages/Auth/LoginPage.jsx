import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Code2, CheckCircle2, Loader2 } from 'lucide-react';
import PublicLayout from '../../components/layout/PublicLayout';
import Button from '../../components/common/Button';
import { useApp } from '../../context/AppContext';

export default function LoginPage() {
  const { login } = useApp();
  const navigate = useNavigate();
  const [email, setEmail] = useState('alex@codemaster.dev');
  const [password, setPassword] = useState('password123');
  const [showPwd, setShowPwd] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      login({ email: email.trim() });
      setLoading(false);
      navigate('/dashboard');
    }, 350);
  };

  return (
    <PublicLayout hideFooter>
      <div className="min-h-[calc(100vh-4rem)] grid grid-cols-1 lg:grid-cols-2">
        <div className="flex items-center justify-center p-6 sm:p-12">
          <div className="w-full max-w-md space-y-6">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-[#F8FAFC]">Welcome back</h1>
              <p className="text-sm text-[#94A3B8] mt-1">
                Sign in to resume your coding streak and saved Playground projects.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {error && (
                <div className="p-3 rounded-[10px] bg-[#EF4444]/15 border border-[#EF4444]/30 text-xs text-[#FCA5A5]">
                  {error}
                </div>
              )}

              <div>
                <label htmlFor="login-email" className="block text-xs font-medium text-[#94A3B8] mb-1.5">
                  Email address
                </label>
                <input
                  id="login-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#111827] border border-[#273449] rounded-[8px] text-[#F8FAFC] focus:border-[#8B5CF6] focus:outline-none"
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label htmlFor="login-password" className="text-xs font-medium text-[#94A3B8]">
                    Password
                  </label>
                  <Link to="/forgot-password" className="text-xs text-[#8B5CF6] hover:underline">
                    Forgot password?
                  </Link>
                </div>
                <div className="relative">
                  <input
                    id="login-password"
                    type={showPwd ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-3.5 pr-10 py-2.5 text-sm bg-[#111827] border border-[#273449] rounded-[8px] text-[#F8FAFC] focus:border-[#8B5CF6] focus:outline-none"
                    placeholder="Enter your password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPwd((v) => !v)}
                    aria-label={showPwd ? 'Hide password' : 'Show password'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-white cursor-pointer"
                  >
                    {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <Button type="submit" variant="primary" size="lg" className="w-full" disabled={loading}>
                {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                {loading ? 'Signing in...' : 'Sign In'}
              </Button>
            </form>

            <p className="text-sm text-[#94A3B8] text-center">
              New to CodeMaster Academy?{' '}
              <Link to="/register" className="text-[#8B5CF6] font-medium hover:underline">
                Create a free account
              </Link>
            </p>
          </div>
        </div>

        {/* Developer Promotional Side */}
        <div className="hidden lg:flex flex-col justify-center p-12 bg-[#111827] border-l border-[#273449]">
          <div className="max-w-md mx-auto space-y-6">
            <div className="w-12 h-12 rounded-[12px] bg-gradient-to-br from-[#8B5CF6] to-[#3B82F6] flex items-center justify-center text-white">
              <Code2 className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold text-[#F8FAFC]">
              Your interactive HTML, CSS & JS workspace awaits.
            </h2>
            <ul className="space-y-3 text-sm text-[#94A3B8]">
              {[
                'Instant sandboxed browser preview with live console output',
                'Track lesson completion, coding streaks, and earned badges',
                'Save playground snippets and export clean HTML files',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#22C55E] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}
