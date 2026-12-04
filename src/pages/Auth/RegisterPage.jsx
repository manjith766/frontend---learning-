import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Loader2, Sparkles } from 'lucide-react';
import PublicLayout from '../../components/layout/PublicLayout';
import Button from '../../components/common/Button';
import { useApp } from '../../context/AppContext';

export default function RegisterPage() {
  const { register } = useApp();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (name.trim().length < 2) {
      setError('Please enter your full name (at least 2 characters).');
      return;
    }
    if (!email.includes('@')) {
      setError('Please provide a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      register({ name: name.trim(), email: email.trim() });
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
              <h1 className="text-2xl sm:text-3xl font-bold text-[#F8FAFC]">Create your account</h1>
              <p className="text-sm text-[#94A3B8] mt-1">
                Start learning HTML, CSS, and JavaScript by building real projects.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {error && (
                <div className="p-3 rounded-[10px] bg-[#EF4444]/15 border border-[#EF4444]/30 text-xs text-[#FCA5A5]">
                  {error}
                </div>
              )}

              <div>
                <label htmlFor="reg-name" className="block text-xs font-medium text-[#94A3B8] mb-1.5">
                  Full Name
                </label>
                <input
                  id="reg-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#111827] border border-[#273449] rounded-[8px] text-[#F8FAFC] focus:border-[#8B5CF6] focus:outline-none"
                  placeholder="Alex Rivera"
                />
              </div>

              <div>
                <label htmlFor="reg-email" className="block text-xs font-medium text-[#94A3B8] mb-1.5">
                  Email address
                </label>
                <input
                  id="reg-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#111827] border border-[#273449] rounded-[8px] text-[#F8FAFC] focus:border-[#8B5CF6] focus:outline-none"
                  placeholder="alex@codemaster.dev"
                />
              </div>

              <div>
                <label htmlFor="reg-pwd" className="block text-xs font-medium text-[#94A3B8] mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="reg-pwd"
                    type={showPwd ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-3.5 pr-10 py-2.5 text-sm bg-[#111827] border border-[#273449] rounded-[8px] text-[#F8FAFC] focus:border-[#8B5CF6] focus:outline-none"
                    placeholder="Minimum 6 characters"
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
                {loading ? 'Creating account...' : 'Create Free Account'}
              </Button>
            </form>

            <p className="text-sm text-[#94A3B8] text-center">
              Already have an account?{' '}
              <Link to="/login" className="text-[#8B5CF6] font-medium hover:underline">
                Log in
              </Link>
            </p>
          </div>
        </div>

        <div className="hidden lg:flex flex-col justify-center p-12 bg-[#111827] border-l border-[#273449]">
          <div className="max-w-md mx-auto space-y-5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-[#8B5CF6]/15 text-[#C4B5FD] border border-[#8B5CF6]/30">
              <Sparkles className="w-3.5 h-3.5" />
              Free Developer Account
            </span>
            <h2 className="text-2xl font-bold text-[#F8FAFC]">
              Build 6 portfolio projects as you learn.
            </h2>
            <p className="text-sm text-[#94A3B8] leading-relaxed">
              Your lessons, coding challenge submissions, and saved Playground code stay synced in your
              workspace.
            </p>
            <pre className="p-4 rounded-[12px] bg-[#0B1020] border border-[#273449] font-mono text-xs text-[#93C5FD] overflow-x-auto">
{`const learner = {
  tracks: ['HTML5', 'CSS3', 'JavaScript'],
  playground: 'Monaco + Sandboxed Iframe',
  goal: 'Ship real frontend projects'
};`}
            </pre>
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}
