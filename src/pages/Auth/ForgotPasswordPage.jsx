import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowLeft } from 'lucide-react';
import PublicLayout from '../../components/layout/PublicLayout';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.includes('@')) {
      setError('Enter a valid email address.');
      return;
    }
    setError('');
    setSent(true);
  };

  return (
    <PublicLayout hideFooter>
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-6">
        <Card className="w-full max-w-md p-6 sm:p-8 space-y-5">
          <Link
            to="/login"
            className="inline-flex items-center gap-1.5 text-xs text-[#94A3B8] hover:text-[#F8FAFC]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to login
          </Link>

          {sent ? (
            <div className="space-y-3 py-2">
              <div className="w-10 h-10 rounded-full bg-[#22C55E]/15 text-[#22C55E] flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <h1 className="text-xl font-bold text-[#F8FAFC]">Check your inbox</h1>
              <p className="text-sm text-[#94A3B8]">
                If an account exists for <strong className="text-[#F8FAFC]">{email}</strong>, a
                password reset link has been queued (demo mode).
              </p>
            </div>
          ) : (
            <>
              <div>
                <h1 className="text-2xl font-bold text-[#F8FAFC]">Reset password</h1>
                <p className="text-sm text-[#94A3B8] mt-1">
                  Enter your account email and we will send reset instructions.
                </p>
              </div>
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {error && (
                  <div className="p-3 rounded-[8px] bg-[#EF4444]/15 border border-[#EF4444]/30 text-xs text-[#FCA5A5]">
                    {error}
                  </div>
                )}
                <div>
                  <label htmlFor="reset-email" className="block text-xs font-medium text-[#94A3B8] mb-1.5">
                    Email address
                  </label>
                  <input
                    id="reset-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@codemaster.dev"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#0B1020] border border-[#273449] rounded-[8px] text-[#F8FAFC] focus:border-[#8B5CF6] focus:outline-none"
                  />
                </div>
                <Button type="submit" variant="primary" className="w-full">
                  Send Reset Link
                </Button>
              </form>
            </>
          )}
        </Card>
      </div>
    </PublicLayout>
  );
}
