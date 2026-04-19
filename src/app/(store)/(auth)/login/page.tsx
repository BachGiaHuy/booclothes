'use client';

import React, { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { Mail, Lock, ArrowRight, Loader2, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const result = await signIn('credentials', {
      email,
      password,
      redirect: false,
    });

    if (result?.error) {
      setError('Email hoặc mật khẩu không đúng. Vui lòng thử lại.');
      setLoading(false);
    } else {
      router.push('/');
      router.refresh();
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#fafafa] px-6 pt-52 pb-24">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white p-12 shadow-sm border border-neutral-100"
      >
        <div className="text-center mb-12">
          <Link href="/" className="inline-block mb-8">
            <span className="text-2xl font-serif tracking-widest uppercase">
              Boo<span className="text-accent italic">clothes</span>
            </span>
          </Link>
          <h1 className="text-3xl font-serif mb-2">Chào mừng trở lại</h1>
          <p className="text-xs text-muted uppercase tracking-[0.2em]">Đăng nhập vào tài khoản của bạn</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest font-bold text-neutral-400">Địa chỉ Email</label>
            <div className="relative">
              <input 
                required
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-neutral-50 px-4 py-4 text-sm outline-none focus:ring-1 focus:ring-accent transition-all"
                placeholder="email@example.com"
              />
              <Mail className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-300" />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest font-bold text-neutral-400">Mật khẩu</label>
            <div className="relative">
              <input 
                required
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-neutral-50 px-4 py-4 text-sm outline-none focus:ring-1 focus:ring-accent transition-all"
                placeholder="••••••••"
              />
              <Lock className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-300" />
            </div>
          </div>

          {error && (
            <div className="p-4 bg-red-50 text-red-500 text-xs flex items-center gap-3 italic">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <button 
            type="submit" 
            disabled={loading}
            className="w-full premium-button py-5 text-xs tracking-[0.3em] uppercase flex items-center justify-center gap-3"
          >
            {loading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <>
                Đăng nhập <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        <div className="mt-12 text-center space-y-4">
          <p className="text-xs text-muted italic">
            Chưa có tài khoản? <Link href="/register" className="text-accent font-bold uppercase tracking-wider underline">Tạo tài khoản</Link>
          </p>
          <div className="h-px bg-neutral-50 w-full" />
          <Link href="/" className="text-[10px] uppercase tracking-[0.2em] text-neutral-400 hover:text-black transition-colors block">
            Quay lại cửa hàng
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default LoginPage;
