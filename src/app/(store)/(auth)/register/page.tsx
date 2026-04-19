'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Mail, Lock, User, Phone, ArrowRight, Loader2, AlertCircle, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { registerUser } from './actions';

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const router = useRouter();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const result = await registerUser(formData);

    if (result.error) {
      setError(result.error);
      setLoading(false);
    } else {
      setSuccess(true);
      setLoading(false);
      setTimeout(() => {
        router.push('/login');
      }, 2000);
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
          <h1 className="text-3xl font-serif mb-2">Tạo tài khoản</h1>
          <p className="text-xs text-muted uppercase tracking-[0.2em]">Tham gia cùng chúng tôi ngay hôm nay</p>
        </div>

        <AnimatePresence mode="wait">
          {success ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-8 space-y-4"
            >
              <div className="flex justify-center">
                <CheckCircle2 className="w-16 h-16 text-green-500" />
              </div>
              <h3 className="text-xl font-serif">Đã tạo tài khoản!</h3>
              <p className="text-sm text-muted">Đang chuyển hướng bạn đến trang đăng nhập...</p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-neutral-400">Họ và tên</label>
                <div className="relative">
                  <input 
                    required
                    name="name"
                    type="text" 
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full bg-neutral-50 px-4 py-4 text-sm outline-none focus:ring-1 focus:ring-accent transition-all"
                    placeholder="Nhập họ tên của bạn"
                  />
                  <User className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-300" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-neutral-400">Địa chỉ Email</label>
                <div className="relative">
                  <input 
                    required
                    name="email"
                    type="email" 
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full bg-neutral-50 px-4 py-4 text-sm outline-none focus:ring-1 focus:ring-accent transition-all"
                    placeholder="email@example.com"
                  />
                  <Mail className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-300" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-neutral-400">Số điện thoại</label>
                  <div className="relative">
                    <input 
                      name="phone"
                      type="tel" 
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full bg-neutral-50 px-4 py-4 text-sm outline-none focus:ring-1 focus:ring-accent transition-all"
                      placeholder="Không bắt buộc"
                    />
                    <Phone className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-300" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-neutral-400">Mật khẩu</label>
                  <div className="relative">
                    <input 
                      required
                      name="password"
                      type="password" 
                      value={formData.password}
                      onChange={handleInputChange}
                      className="w-full bg-neutral-50 px-4 py-4 text-sm outline-none focus:ring-1 focus:ring-accent transition-all"
                      placeholder="••••••••"
                    />
                    <Lock className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-300" />
                  </div>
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
                    Tạo tài khoản <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          )}
        </AnimatePresence>

        <div className="mt-12 text-center space-y-4">
          <p className="text-xs text-muted italic">
            Đã có tài khoản? <Link href="/login" className="text-accent font-bold uppercase tracking-wider underline">Đăng nhập</Link>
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

export default RegisterPage;
