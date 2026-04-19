'use client';

import React, { useState } from 'react';
import { useCart } from '@/store/useCart';
import { formatPrice } from '@/lib/utils';
import { createOrder } from './actions';
import { CheckCircle2, AlertCircle, ArrowRight, Loader2, FileText, CreditCard, Truck, Wallet, QrCode, Copy, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

// --- CONFIGURATION ---
const BANK_ID = "MB"; // Ngân hàng (VCB, MB, TCB...)
const ACCOUNT_NO = "03781b50302d403d"; // Số tài khoản
const ACCOUNT_NAME = "BOOCLOTHES ATELIER"; // Tên chủ tài khoản
// ---------------------

const CheckoutPage = () => {
  const { items, getTotalPrice, clearCart } = useCart();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'vietqr'>('cod');
  const [copied, setCopied] = useState(false);
  const [hasMounted, setHasMounted] = useState(false);

  React.useEffect(() => {
    setHasMounted(true);
  }, []);

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const subtotal = getTotalPrice();
    const vat = subtotal * 0.02;
    const finalTotal = subtotal + vat;

    const result = await createOrder({
      customerName: `${formData.firstName} ${formData.lastName}`,
      customerEmail: formData.email,
      customerPhone: formData.phone,
      shippingAddress: {
        address: formData.address,
        city: formData.city,
        postalCode: formData.postalCode
      },
      items,
      totalAmount: finalTotal,
      paymentMethod: paymentMethod
    });

    if (result.error) {
      setError(result.error);
      setLoading(false);
    } else {
      setSuccess(result.orderId!);
      clearCart();
      setLoading(false);
    }
  };

  if (!hasMounted) return null;

  if (success) {
    return (
      <div className="container mx-auto px-6 py-40 min-h-screen text-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-xl mx-auto space-y-8"
        >
          <div className="flex justify-center">
            <div className="w-24 h-24 bg-accent/5 rounded-full flex items-center justify-center relative">
              <CheckCircle2 className="w-12 h-12 text-accent" />
              <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1.5, opacity: 0 }}
                transition={{ duration: 1, repeat: Infinity }}
                className="absolute inset-0 rounded-full border border-accent"
              />
            </div>
          </div>
          
          <div>
            <h1 className="text-5xl font-serif mb-4 text-black">Cảm ơn bạn!</h1>
            <p className="text-neutral-500 font-light leading-relaxed max-w-md mx-auto">
              Đơn hàng <span className="text-black font-bold">#{success.slice(-8).toUpperCase()}</span> đã được ghi nhận hệ thống.
              {paymentMethod === 'vietqr' ? ' Vui lòng hoàn tất thanh toán để chúng tôi xử lý đơn hàng nhanh nhất.' : ' Chúng tôi sẽ liên hệ xác nhận và giao hàng cho bạn sớm nhất.'}
            </p>
          </div>

          {paymentMethod === 'vietqr' && (
            <div className="bg-neutral-50 p-8 rounded-sm border border-neutral-100 space-y-6">
              <div className="flex flex-col items-center">
                <div className="bg-white p-4 rounded-xl shadow-sm mb-4">
                  <img 
                    src={`https://img.vietqr.io/image/${BANK_ID}-${ACCOUNT_NO}-compact2.png?amount=${getTotalPrice() * 1.02}&addInfo=BOO${success.slice(-6).toUpperCase()}&accountName=${encodeURIComponent(ACCOUNT_NAME)}`}
                    alt="VietQR"
                    className="w-64 h-64 object-contain"
                  />
                </div>
                <p className="text-[10px] uppercase tracking-widest font-black text-neutral-400 mb-6">Quét mã để thanh toán</p>
                
                <div className="w-full space-y-3">
                  <div className="flex justify-between items-center p-4 bg-white border border-neutral-100">
                    <span className="text-[10px] uppercase font-bold text-neutral-400">Số tiền (Gồm 2% VAT)</span>
                    <span className="text-sm font-bold text-accent">{formatPrice(getTotalPrice() * 1.02)}</span>
                  </div>
                  <div className="flex justify-between items-center p-4 bg-white border border-neutral-100">
                    <span className="text-[10px] uppercase font-bold text-neutral-400">Nội dung</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-mono font-bold uppercase">BOO{success.slice(-6).toUpperCase()}</span>
                      <button onClick={() => copyToClipboard(`BOO${success.slice(-6).toUpperCase()}`)} className="p-1 hover:bg-neutral-50 rounded">
                        {copied ? <Check className="w-3 h-3 text-green-500" /> : <Copy className="w-3 h-3" />}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="pt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link href={`/don-hang/${success}/invoice`} className="premium-button py-5 text-xs tracking-widest uppercase flex items-center justify-center gap-2">
              <FileText className="w-4 h-4" />
              Xem hóa đơn điện tử
            </Link>
            <Link href={`/theo-doi-don-hang?orderId=${success}&phone=${formData.phone}`} className="text-xs font-bold tracking-widest uppercase text-black hover:bg-neutral-50 transition-colors flex items-center justify-center gap-2 border border-neutral-200 py-5 rounded-sm">
              Theo dõi hành trình
            </Link>
          </div>
          
          <Link href="/" className="inline-block text-[10px] font-bold tracking-[0.3em] uppercase text-neutral-400 hover:text-black transition-colors pt-4">
            Quay về trang chủ
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-6 pt-52 pb-32 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row items-start gap-16">
          {/* Main Form */}
          <div className="flex-1 w-full space-y-16">
            <div>
              <h1 className="text-6xl font-serif mb-4 text-black tracking-tighter">Thanh toán</h1>
              <p className="text-neutral-700 font-light text-lg">Hoàn tất trải nghiệm mua sắm Atelier của bạn.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-12">
              {/* Step 01: Shipping */}
              <section className="bg-white p-10 border border-neutral-100 shadow-[0_10px_40px_rgba(0,0,0,0.02)]">
                <div className="flex items-center gap-6 mb-10">
                  <span className="text-4xl font-serif text-neutral-300 italic">01</span>
                  <h3 className="text-xs uppercase tracking-[0.3em] font-black text-black">Thông tin vận chuyển</h3>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-bold text-neutral-600 ml-1">Họ</label>
                    <input required name="firstName" value={formData.firstName} onChange={handleInputChange} type="text" placeholder="Nguyễn" className="w-full bg-neutral-50 px-5 py-4 text-sm outline-none border border-transparent focus:border-black transition-all text-black placeholder:text-neutral-400" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-bold text-neutral-600 ml-1">Tên</label>
                    <input required name="lastName" value={formData.lastName} onChange={handleInputChange} type="text" placeholder="Văn A" className="w-full bg-neutral-50 px-5 py-4 text-sm outline-none border border-transparent focus:border-black transition-all text-black placeholder:text-neutral-400" />
                  </div>
                </div>
                
                <div className="mt-6 space-y-2">
                  <label className="text-[10px] uppercase font-bold text-neutral-600 ml-1">Địa chỉ nhận hàng</label>
                  <input required name="address" value={formData.address} onChange={handleInputChange} type="text" placeholder="Số nhà, tên đường, phường/xã..." className="w-full bg-neutral-50 px-5 py-4 text-sm outline-none border border-transparent focus:border-black transition-all text-black placeholder:text-neutral-400" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-bold text-neutral-600 ml-1">Tỉnh / Thành phố</label>
                    <input required name="city" value={formData.city} onChange={handleInputChange} type="text" placeholder="Hà Nội" className="w-full bg-neutral-50 px-5 py-4 text-sm outline-none border border-transparent focus:border-black transition-all text-black placeholder:text-neutral-400" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-bold text-neutral-600 ml-1">Mã bưu điện</label>
                    <input required name="postalCode" value={formData.postalCode} onChange={handleInputChange} type="text" placeholder="100000" className="w-full bg-neutral-50 px-5 py-4 text-sm outline-none border border-transparent focus:border-black transition-all text-black placeholder:text-neutral-400" />
                  </div>
                </div>
              </section>

              {/* Step 02: Contact */}
              <section className="bg-white p-10 border border-neutral-100 shadow-[0_10px_40px_rgba(0,0,0,0.02)]">
                <div className="flex items-center gap-6 mb-10">
                  <span className="text-4xl font-serif text-neutral-300 italic">02</span>
                  <h3 className="text-xs uppercase tracking-[0.3em] font-black text-black">Liên hệ</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-bold text-neutral-600 ml-1">Email</label>
                    <input required name="email" value={formData.email} onChange={handleInputChange} type="email" placeholder="example@gmail.com" className="w-full bg-neutral-50 px-5 py-4 text-sm outline-none border border-transparent focus:border-black transition-all text-black placeholder:text-neutral-400" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-bold text-neutral-600 ml-1">Số điện thoại</label>
                    <input required name="phone" value={formData.phone} onChange={handleInputChange} type="tel" placeholder="090 123 4567" className="w-full bg-neutral-50 px-5 py-4 text-sm outline-none border border-transparent focus:border-black transition-all text-black placeholder:text-neutral-400" />
                  </div>
                </div>
              </section>

              {/* Step 03: Payment Methods */}
              <section className="bg-white p-10 border border-neutral-100 shadow-[0_10px_40px_rgba(0,0,0,0.02)]">
                <div className="flex items-center gap-6 mb-10">
                  <span className="text-4xl font-serif text-neutral-300 italic">03</span>
                  <h3 className="text-xs uppercase tracking-[0.3em] font-black text-black">Hình thức thanh toán</h3>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <button 
                    type="button" 
                    onClick={() => setPaymentMethod('cod')}
                    className={`relative p-6 border text-left transition-all ${paymentMethod === 'cod' ? 'border-black bg-black text-white shadow-lg' : 'border-neutral-200 hover:border-neutral-400'}`}
                  >
                    <div className="flex justify-between items-start mb-4">
                      <Truck className={`w-7 h-7 ${paymentMethod === 'cod' ? 'text-white' : 'text-neutral-700'}`} />
                      {paymentMethod === 'cod' && <CheckCircle2 className="w-5 h-5 text-accent" />}
                    </div>
                    <span className="block text-xs uppercase font-black tracking-widest mb-1">COD</span>
                    <span className={`text-[10px] ${paymentMethod === 'cod' ? 'text-neutral-300' : 'text-neutral-600'} font-medium`}>Thanh toán khi nhận hàng</span>
                  </button>

                  <button 
                    type="button" 
                    onClick={() => setPaymentMethod('vietqr')}
                    className={`relative p-6 border text-left transition-all ${paymentMethod === 'vietqr' ? 'border-black bg-black text-white shadow-lg' : 'border-neutral-200 hover:border-neutral-400'}`}
                  >
                    <div className="flex justify-between items-start mb-4">
                      <QrCode className={`w-7 h-7 ${paymentMethod === 'vietqr' ? 'text-white' : 'text-neutral-700'}`} />
                      {paymentMethod === 'vietqr' && <CheckCircle2 className="w-5 h-5 text-accent" />}
                    </div>
                    <span className="block text-xs uppercase font-black tracking-widest mb-1">VietQR</span>
                    <span className={`text-[10px] ${paymentMethod === 'vietqr' ? 'text-neutral-300' : 'text-neutral-600'} font-medium`}>Chuyển khoản nhanh qua QR</span>
                  </button>
                </div>

                {paymentMethod === 'vietqr' && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="mt-6 p-6 bg-neutral-50 border-l-2 border-accent"
                  >
                    <p className="text-[11px] text-neutral-800 leading-relaxed italic font-medium">
                      Mã QR thanh toán sẽ được hiển thị ngay sau khi bạn xác nhận đơn hàng. Vui lòng chuẩn bị ứng dụng ngân hàng để quét mã.
                    </p>
                  </motion.div>
                )}
              </section>

              {error && (
                <div className="p-5 bg-red-50 text-red-500 text-[10px] uppercase tracking-widest font-bold flex items-center gap-3 border border-red-100">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <button 
                type="submit"
                disabled={loading || items.length === 0}
                className="w-full bg-black text-white py-6 text-xs tracking-[0.4em] font-black uppercase transition-all flex items-center justify-center gap-3 disabled:bg-neutral-200 hover:bg-neutral-800"
              >
                {loading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    Hoàn tất đơn hàng <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Sidebar Summary */}
          <div className="w-full lg:w-[450px] sticky top-32">
            <div className="bg-white p-10 border border-neutral-100 shadow-[0_20px_60px_rgba(0,0,0,0.03)]">
              <h3 className="font-serif text-3xl mb-10 text-black">Tóm tắt đơn hàng</h3>
              
              <div className="space-y-8 max-h-[400px] overflow-y-auto pr-4 custom-scrollbar">
                {!hasMounted ? (
                  <div className="flex flex-col gap-6">
                    {[1, 2].map((i) => (
                      <div key={i} className="flex gap-6 animate-pulse">
                        <div className="w-20 h-28 bg-neutral-100" />
                        <div className="flex-1 space-y-2 py-2">
                          <div className="h-4 bg-neutral-100 w-full" />
                          <div className="h-3 bg-neutral-100 w-1/2" />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : items.length === 0 ? (
                  <p className="text-sm text-neutral-400 italic">Giỏ hàng Atelier của bạn đang trống.</p>
                ) : (
                  items.map((item) => (
                    <div key={`${item.id}-${item.size}`} className="flex gap-6 group">
                      <div className="relative w-20 h-28 flex-shrink-0 overflow-hidden bg-neutral-100">
                        <img src={item.image} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                        <div className="absolute top-1 left-1 bg-black text-white text-[8px] px-2 py-1 font-bold">x{item.quantity}</div>
                      </div>
                      <div className="flex-1 flex flex-col justify-center">
                        <h4 className="text-xs uppercase font-black tracking-widest text-black mb-1">{item.name}</h4>
                        <p className="text-[10px] text-neutral-400 uppercase font-medium">Bản Atelier · {item.size}</p>
                        <p className="text-sm font-serif mt-3 text-black italic">{formatPrice(item.price * item.quantity)}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>

              <div className="mt-10 pt-10 border-t border-neutral-100 space-y-4">
                <div className="flex justify-between items-center text-xs uppercase tracking-widest">
                  <span className="text-neutral-400 font-bold">Tạm tính</span>
                  <span className="text-black font-medium font-serif">{formatPrice(getTotalPrice())}</span>
                </div>
                <div className="flex justify-between items-center text-xs uppercase tracking-widest">
                  <span className="text-neutral-400 font-bold">Thuế VAT (2%)</span>
                  <span className="text-black font-medium font-serif">{formatPrice(getTotalPrice() * 0.02)}</span>
                </div>
                <div className="flex justify-between items-center text-xs uppercase tracking-widest">
                  <span className="text-neutral-400 font-bold">Giao hàng Premium</span>
                  <span className="text-green-600 font-black italic">Miễn phí</span>
                </div>
                
                <div className="pt-8 mt-4 border-t-2 border-black">
                  <div className="flex justify-between items-end mb-1">
                    <span className="text-xs uppercase tracking-[0.3em] font-black text-black">Tổng thanh toán</span>
                    <span className="text-2xl font-serif text-black">{formatPrice(getTotalPrice() * 1.02)}</span>
                  </div>
                  <p className="text-[9px] text-neutral-400 italic font-medium leading-relaxed">
                    * Đã bao gồm Thuế GTGT được áp dụng theo quy chuẩn dành cho dòng sản phẩm Atelier cao cấp.
                  </p>
                </div>
              </div>

              {/* Secure Checkout Badge */}
              <div className="mt-10 p-5 bg-neutral-50 rounded-sm flex items-center gap-4">
                <div className="w-10 h-10 border border-neutral-200 rounded-full flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5 text-neutral-300" />
                </div>
                <p className="text-[10px] text-neutral-400 uppercase tracking-widest font-black leading-tight">
                  Thanh toán an toàn bởi Booclothes Atelier
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
