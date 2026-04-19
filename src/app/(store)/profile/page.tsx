'use client';

import React, { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import {
  User as UserIcon,
  Package,
  ShieldCheck,
  LogOut,
  ChevronRight,
  Clock,
  CheckCircle2,
  Truck,
  Loader2,
  Lock,
  FileText,
  QrCode,
  Copy,
  Check,
  X,
  Search as SearchIcon,
  Award as AwardIcon,
  Hash,
  AlertCircle,
  User
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { getUserProfileData, updatePassword } from './actions';
import { formatPrice } from '@/lib/utils';
import { signOut } from 'next-auth/react';
import ClientOnlyDate from '@/components/ui/ClientOnlyDate';
import { checkWarranty } from '../tra-cuu-bao-hanh/actions';
import { cn } from '@/lib/utils';

// --- CONFIGURATION ---
const BANK_ID = "MB"; // Ngân hàng (VCB, MB, TCB...)
const ACCOUNT_NO = "03781b50302d403d"; // Số tài khoản
const ACCOUNT_NAME = "BOOCLOTHES ATELIER"; // Tên chủ tài khoản
// ---------------------

const ProfilePage = () => {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('orders'); // 'orders', 'info', 'security'
  const [profileData, setProfileData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  // Payment Modal State
  const [selectedOrderForPayment, setSelectedOrderForPayment] = useState<any>(null);
  const [copied, setCopied] = useState(false);

  // Warranty Lookup State
  const [warrantyLookupValue, setWarrantyLookupValue] = useState('');
  const [warrantyResult, setWarrantyResult] = useState<any>(null);
  const [warrantyError, setWarrantyError] = useState<string | null>(null);
  const [warrantyLoading, setWarrantyLoading] = useState(false);

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
    } else if (status === 'authenticated') {
      fetchProfile();
    }
  }, [status, router]);

  const fetchProfile = async () => {
    setLoading(true);
    const result = await getUserProfileData();
    if (result.user) {
      setProfileData(result.user);
    }
    setLoading(false);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleUpdatePassword = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setActionLoading(true);
    setMessage(null);

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    if (data.newPassword !== data.confirmPassword) {
      setMessage({ type: 'error', text: 'Mật khẩu mới không khớp' });
      setActionLoading(false);
      return;
    }

    const result = await updatePassword({
      currentPassword: data.currentPassword,
      newPassword: data.newPassword
    });

    if (result.success) {
      setMessage({ type: 'success', text: 'Cập nhật mật khẩu thành công' });
      (e.target as HTMLFormElement).reset();
    } else {
      setMessage({ type: 'error', text: result.error || 'Cập nhật mật khẩu thất bại' });
    }
    setActionLoading(false);
  };

  const handleWarrantyLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    setWarrantyLoading(true);
    setWarrantyError(null);
    setWarrantyResult(null);

    const result = await checkWarranty(warrantyLookupValue, profileData.phone || '');
    if (result.error) {
      setWarrantyError(result.error);
    } else {
      setWarrantyResult(result.warranty);
    }
    setWarrantyLoading(false);
  };

  if (loading || status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-secondary">
        <Loader2 className="w-8 h-8 animate-spin text-accent" />
      </div>
    );
  }

  const tabs = [
    { id: 'orders', label: 'Lịch sử mua hàng', icon: Package },
    { id: 'info', label: 'Thông tin cá nhân', icon: User },
    { id: 'security', label: 'Bảo mật', icon: ShieldCheck },
    { id: 'warranty', label: 'Tra cứu bảo hành', icon: AwardIcon },
    { id: 'tracking', label: 'Theo dõi đơn hàng', icon: Truck, disabled: !profileData?.orders || profileData?.orders?.length === 0 },
  ];

  return (
    <div className="min-h-screen bg-[#fafafa] pt-48 pb-24 px-6">
      <div className="container mx-auto max-w-7xl">
        <div className="flex flex-col lg:flex-row gap-12">

          {/* Sidebar */}
          <aside className="w-full lg:w-80 space-y-8">
            <div className="bg-white p-8 border border-neutral-100 shadow-sm rounded-sm">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-16 rounded-full bg-neutral-50 flex items-center justify-center text-xl font-serif font-bold border border-neutral-100">
                  {profileData?.name?.charAt(0) || 'U'}
                </div>
                <div>
                  <h1 className="text-xl font-serif">{profileData?.name}</h1>
                  <p className="text-[10px] text-muted uppercase tracking-widest">{profileData?.role}</p>
                </div>
              </div>

              <div className="space-y-1">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => {
                      if (tab.disabled) return;
                      setActiveTab(tab.id);
                      setMessage(null);
                    }}
                    className={`w-full flex items-center justify-between px-4 py-3 text-xs tracking-widest uppercase font-bold transition-all rounded-sm ${activeTab === tab.id
                        ? 'bg-black text-white'
                        : tab.disabled
                          ? 'text-neutral-200 cursor-not-allowed opacity-50'
                          : 'text-neutral-400 hover:bg-neutral-50 hover:text-black'
                      }`}
                  >
                    <div className="flex items-center gap-3">
                      <tab.icon className="w-4 h-4" />
                      {tab.label}
                    </div>
                    {tab.disabled ? (
                      <Lock className="w-3 h-3" />
                    ) : (
                      <ChevronRight className={`w-3 h-3 transition-transform ${activeTab === tab.id ? 'rotate-90' : ''}`} />
                    )}
                  </button>
                ))}
              </div>

              <div className="mt-8 pt-8 border-t border-neutral-50">
                <button
                  onClick={() => signOut({ callbackUrl: '/' })}
                  className="w-full flex items-center gap-3 px-4 py-3 text-xs tracking-widest uppercase font-bold text-red-500 hover:bg-red-50 transition-all rounded-sm"
                >
                  <LogOut className="w-4 h-4" />
                  Đăng xuất
                </button>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            <AnimatePresence mode="wait">
              {activeTab === 'orders' && (
                <motion.div
                  key="orders"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  <h2 className="text-3xl font-serif">Lịch sử mua hàng</h2>

                  {profileData?.orders?.length === 0 ? (
                    <div className="bg-white p-12 text-center border border-neutral-100 rounded-sm">
                      <Package className="w-12 h-12 text-neutral-200 mx-auto mb-4" />
                      <p className="text-muted font-light italic">Bạn chưa thực hiện đơn đặt hàng nào.</p>
                      <button
                        onClick={() => router.push('/')}
                        className="mt-6 premium-button px-8 py-3 text-[10px] tracking-widest uppercase"
                      >
                        Bắt đầu mua sắm
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {profileData?.orders?.map((order: any) => (
                        <div key={order.id} className="bg-white p-6 border border-neutral-100 shadow-sm rounded-sm hover:border-accent transition-colors group">
                          <div className="flex flex-col md:flex-row justify-between gap-6">
                            <div className="flex-1">
                              <div className="flex items-center flex-nowrap gap-2 md:gap-3 mb-2 overflow-x-auto no-scrollbar">
                                <span className="text-[12px] font-bold text-black/90 tabular-nums">#{order.id.slice(-8).toUpperCase()}</span>
                                <span className={cn(
                                  "text-[10px] font-black uppercase tracking-[0.1em] px-2.5 py-1 rounded-sm whitespace-nowrap",
                                  order.status === 'delivered' ? 'bg-emerald-50 text-emerald-700' :
                                    order.status === 'shipping' ? 'bg-blue-50 text-blue-700' : 'bg-neutral-100 text-neutral-600'
                                )}>
                                  {order.status === 'delivered' ? 'Đã giao' :
                                    order.status === 'shipping' ? 'Đang giao' : 'Đang xử lý'}
                                </span>

                                {/* Payment Badge */}
                                <span className={cn(
                                  "text-[10px] font-black uppercase tracking-[0.1em] px-2.5 py-1 rounded-sm flex items-center gap-1.5 whitespace-nowrap",
                                  order.paymentStatus === 'paid' ? 'bg-emerald-100/50 text-emerald-800' :
                                    order.paymentStatus === 'processing' && order.paymentMethod === 'vietqr' ? 'bg-amber-100/50 text-amber-800' :
                                      'bg-neutral-100 text-neutral-500'
                                )}>
                                  {order.paymentStatus === 'paid' ? (
                                    <>
                                      <CheckCircle2 className="w-3 h-3" />
                                      Đã thanh toán
                                    </>
                                  ) : order.paymentMethod === 'vietqr' && order.paymentStatus === 'processing' ? (
                                    <>
                                      <QrCode className="w-3 h-3" />
                                      Chờ QR
                                    </>
                                  ) : (
                                    'Chưa thanh toán'
                                  )}
                                </span>
                              </div>
                              <p className="text-2xl font-serif text-black tracking-tight">{formatPrice(order.totalAmount)}</p>
                              <div className="flex items-center gap-3 mt-1.5">
                                <p className="text-[10px] text-muted uppercase tracking-widest">
                                  {order.paymentMethod === 'vietqr' ? 'VietQR' : 'COD'}
                                </p>
                                <span className="w-1 h-1 rounded-full bg-neutral-200" />
                                <div className="text-[10px] text-muted italic flex items-center gap-1">
                                  <span>Đặt ngày</span>
                                  <ClientOnlyDate date={order.createdAt} showTime={false} />
                                </div>
                              </div>
                            </div>

                            <div className="hidden lg:block text-right pr-6 border-r border-neutral-100">
                              <p className="text-[9px] uppercase tracking-[0.2em] font-black text-neutral-400 mb-1.5 animate-pulse">Cập nhật mới nhất</p>
                              <p className="text-[12px] font-medium max-w-[200px] truncate italic text-black/80">
                                {order.trackingUpdates?.[0]?.description || 'Đang xác nhận đơn hàng'}
                              </p>
                            </div>
                            <div className="flex items-center flex-nowrap gap-2 sm:gap-3">
                              {order.paymentMethod === 'vietqr' && order.paymentStatus === 'processing' && (
                                <button
                                  onClick={() => setSelectedOrderForPayment(order)}
                                  className="bg-accent text-white px-5 py-2.5 text-[10px] tracking-widest uppercase font-bold hover:bg-black transition-all flex items-center gap-2 shadow-sm"
                                >
                                  <QrCode className="w-3.5 h-3.5" />
                                  Thêm thanh toán
                                </button>
                              )}
                              <button
                                onClick={() => router.push(`/theo-doi-don-hang?orderId=${order.id}&phone=${order.customerPhone}`)}
                                className="h-11 px-5 text-[10px] tracking-[0.2em] uppercase font-black bg-black text-white hover:bg-neutral-800 transition-all shadow-sm whitespace-nowrap"
                              >
                                Theo chân
                              </button>
                              <button
                                onClick={() => router.push(`/don-hang/${order.id}/invoice`)}
                                className="h-11 px-5 text-[10px] tracking-[0.2em] uppercase font-black border border-neutral-200 bg-white hover:border-black transition-all flex items-center gap-2 whitespace-nowrap"
                              >
                                <FileText className="w-3.5 h-3.5" />
                                Hóa đơn
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </motion.div>
              )}

              {activeTab === 'info' && (
                <motion.div
                  key="info"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  <h2 className="text-3xl font-serif">Thông tin tài khoản</h2>
                  <div className="bg-white p-8 border border-neutral-100 shadow-sm rounded-sm space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div>
                        <label className="text-[10px] uppercase tracking-widest font-bold text-neutral-400 block mb-2">Họ và tên</label>
                        <p className="text-sm border-b border-neutral-50 pb-2">{profileData?.name}</p>
                      </div>
                      <div>
                        <label className="text-[10px] uppercase tracking-widest font-bold text-neutral-400 block mb-2">Địa chỉ Email</label>
                        <p className="text-sm border-b border-neutral-50 pb-2">{profileData?.email}</p>
                      </div>
                      <div>
                        <label className="text-[10px] uppercase tracking-widest font-bold text-neutral-400 block mb-2">Số điện thoại</label>
                        <p className="text-sm border-b border-neutral-50 pb-2">{profileData?.phone || 'Chưa cung cấp'}</p>
                      </div>
                      <div>
                        <label className="text-[10px] uppercase tracking-widest font-bold text-neutral-400 block mb-2">Thành viên từ</label>
                        <p className="text-sm border-b border-neutral-50 pb-2">{new Date(profileData?.createdAt).toLocaleDateString('vi-VN')}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'security' && (
                <motion.div
                  key="security"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  <h2 className="text-3xl font-serif">Thiết lập bảo mật</h2>
                  <div className="bg-white p-8 border border-neutral-100 shadow-sm rounded-sm">
                    <h3 className="text-sm font-bold uppercase tracking-widest mb-8 flex items-center gap-2">
                      <Lock className="w-4 h-4" /> Cập nhật mật khẩu
                    </h3>

                    <form onSubmit={handleUpdatePassword} className="max-w-md space-y-6">
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest font-bold text-neutral-400">Mật khẩu hiện tại</label>
                        <input name="currentPassword" type="password" required className="w-full bg-neutral-50 px-4 py-3 text-sm outline-none focus:ring-1 focus:ring-accent transition-all" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest font-bold text-neutral-400">Mật khẩu mới</label>
                        <input name="newPassword" type="password" required className="w-full bg-neutral-50 px-4 py-3 text-sm outline-none focus:ring-1 focus:ring-accent transition-all" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest font-bold text-neutral-400">Xác nhận mật khẩu mới</label>
                        <input name="confirmPassword" type="password" required className="w-full bg-neutral-50 px-4 py-3 text-sm outline-none focus:ring-1 focus:ring-accent transition-all" />
                      </div>

                      {message && (
                        <div className={`p-4 text-xs flex items-center gap-3 border ${message.type === 'success' ? 'bg-green-50 text-green-600 border-green-100' : 'bg-red-50 text-red-500 border-red-100'}`}>
                          {message.type === 'success' ? <CheckCircle2 className="w-4 h-4" /> : <ShieldCheck className="w-4 h-4" />}
                          <span>{message.text}</span>
                        </div>
                      )}

                      <button
                        type="submit"
                        disabled={actionLoading}
                        className="premium-button w-full py-4 text-[10px] tracking-widest uppercase flex items-center justify-center gap-3"
                      >
                        {actionLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Xác nhận thay đổi'}
                      </button>
                    </form>
                  </div>
                </motion.div>
              )}

              {activeTab === 'warranty' && (
                <motion.div
                  key="warranty"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  <h2 className="text-3xl font-serif">Đặc quyền bảo hành</h2>
                  <div className="bg-white p-8 border border-neutral-100 shadow-sm rounded-sm">
                    <div className="max-w-md space-y-8">
                      <p className="text-xs text-neutral-500 font-light leading-relaxed italic">
                        Tra cứu thời hạn bảo hành cho các sản phẩm Booclothes Atelier. Hệ thống sẽ tự động sử dụng số điện thoại cá nhân của bạn để đối soát.
                      </p>

                      <form onSubmit={handleWarrantyLookup} className="space-y-6">
                        <div className="space-y-2">
                          <label className="text-[10px] uppercase tracking-widest font-bold text-neutral-400">Mã Serial / Mã Đơn hàng</label>
                          <div className="relative group">
                            <Hash className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-200" />
                            <input
                              type="text"
                              required
                              value={warrantyLookupValue}
                              onChange={(e) => setWarrantyLookupValue(e.target.value)}
                              placeholder="BC-XXXXXX"
                              className="w-full bg-neutral-50 px-12 py-3 text-sm focus:ring-1 focus:ring-accent outline-none border border-neutral-50"
                            />
                          </div>
                        </div>

                        {warrantyError && (
                          <div className="p-4 bg-red-50 text-red-500 text-[10px] flex items-center gap-3 border border-red-100 italic">
                            <AlertCircle className="w-4 h-4 flex-shrink-0" />
                            <span>{warrantyError}</span>
                          </div>
                        )}

                        <button
                          type="submit"
                          disabled={warrantyLoading}
                          className="premium-button w-full py-4 text-[10px] tracking-widest uppercase flex items-center justify-center gap-3"
                        >
                          {warrantyLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : (
                            <>
                              <SearchIcon className="w-4 h-4" />
                              Kích hoạt tra cứu
                            </>
                          )}
                        </button>
                      </form>

                      {warrantyResult && (
                        <div className="mt-12 p-6 border border-accent/20 bg-accent/[0.02] space-y-4">
                          <div className="flex justify-between items-start">
                            <div>
                              <h4 className="text-sm font-bold uppercase tracking-widest">{warrantyResult.product.name}</h4>
                              <p className="text-[10px] text-muted uppercase tracking-widest mt-1">S/N: {warrantyResult.serialNumber}</p>
                            </div>
                            <AwardIcon className="w-6 h-6 text-accent" />
                          </div>
                          <div className="h-px bg-accent/10 w-full" />
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <p className="text-[9px] uppercase tracking-widest text-neutral-400 mb-1">Bắt đầu</p>
                              <p className="text-[11px] font-bold">{new Date(warrantyResult.startDate).toLocaleDateString('vi-VN')}</p>
                            </div>
                            <div>
                              <p className="text-[9px] uppercase tracking-widest text-neutral-400 mb-1">Hết hạn</p>
                              <p className={cn(
                                "text-[11px] font-bold",
                                new Date(warrantyResult.endDate) < new Date() ? "text-red-500" : "text-emerald-600"
                              )}>{new Date(warrantyResult.endDate).toLocaleDateString('vi-VN')}</p>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'tracking' && (
                <motion.div
                  key="tracking"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  <h2 className="text-3xl font-serif">Theo dõi vận chuyển</h2>
                  <div className="space-y-4 text-[12px] text-neutral-500 font-light italic mb-8">
                    Chỉ hiển thị các đơn hàng đang trong hành trình vận chuyển hoặc đang chuẩn bị.
                  </div>

                  <div className="space-y-4">
                    {profileData?.orders?.filter((o: any) => ['pending', 'processing', 'shipping'].includes(o.status)).length === 0 ? (
                      <div className="bg-white p-12 text-center border border-neutral-100 rounded-sm">
                        <Truck className="w-12 h-12 text-neutral-200 mx-auto mb-4" />
                        <p className="text-muted font-light italic">Hiện không có đơn hàng nào đang trong quá trình vận chuyển.</p>
                      </div>
                    ) : (
                      profileData?.orders
                        .filter((o: any) => ['pending', 'processing', 'shipping'].includes(o.status))
                        .map((order: any) => (
                          <div key={order.id} className="bg-white p-8 border border-neutral-100 shadow-sm rounded-sm">
                            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                              <div className="space-y-2">
                                <div className="flex items-center gap-3">
                                  <span className="text-[11px] font-black uppercase tracking-widest bg-black text-white px-3 py-1">#{order.id.slice(-8).toUpperCase()}</span>
                                  <div className="flex items-center gap-2">
                                    <span className="relative flex h-2 w-2">
                                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                                      <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
                                    </span>
                                    <span className="text-[10px] font-bold uppercase tracking-widest text-accent">
                                      {order.status === 'shipping' ? 'Đang vận chuyển' : 'Đang chuẩn bị'}
                                    </span>
                                  </div>
                                </div>
                                <p className="text-[11px] text-muted mt-2 font-medium italic">
                                  {order.trackingUpdates?.[0]?.description || 'Đơn hàng đang chờ xử lý...'}
                                </p>
                              </div>
                              <button
                                onClick={() => router.push(`/theo-doi-don-hang?orderId=${order.id}&phone=${order.customerPhone}`)}
                                className="premium-button px-8 py-3 text-[10px] tracking-widest uppercase flex items-center gap-3"
                              >
                                <SearchIcon className="w-3.5 h-3.5" />
                                Theo chân chi tiết
                              </button>
                            </div>
                          </div>
                        ))
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </main>
        </div>
      </div>

      {/* Payment Modal */}
      <AnimatePresence>
        {selectedOrderForPayment && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center px-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedOrderForPayment(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative bg-white w-full max-w-lg p-10 border border-neutral-100 shadow-2xl rounded-sm"
            >
              <button
                onClick={() => setSelectedOrderForPayment(null)}
                className="absolute top-6 right-6 text-neutral-400 hover:text-black transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="text-center space-y-8">
                <div>
                  <h3 className="text-[11px] uppercase tracking-[0.3em] font-black text-accent mb-2">Thanh toán đơn hàng</h3>
                  <p className="text-2xl font-serif text-black uppercase tracking-widest border-b border-neutral-100 pb-4 inline-block">
                    #{selectedOrderForPayment.id.slice(-8).toUpperCase()}
                  </p>
                </div>

                <div className="bg-neutral-50 p-6 rounded-sm border border-neutral-100 inline-block">
                  <div className="bg-white p-4 rounded-xl shadow-sm">
                    <img
                      src={`https://img.vietqr.io/image/${BANK_ID}-${ACCOUNT_NO}-compact2.png?amount=${selectedOrderForPayment.totalAmount}&addInfo=BOO${selectedOrderForPayment.id.slice(-6).toUpperCase()}&accountName=${encodeURIComponent(ACCOUNT_NAME)}`}
                      alt="VietQR"
                      className="w-56 h-56 object-contain"
                    />
                  </div>
                </div>

                <div className="space-y-4 w-full text-left">
                  <div className="flex justify-between items-center p-4 bg-neutral-50 rounded-sm">
                    <span className="text-[10px] uppercase font-bold text-neutral-400 tracking-widest">Số tiền cần trả</span>
                    <span className="text-lg font-serif italic text-accent tabular-nums">{formatPrice(selectedOrderForPayment.totalAmount)}</span>
                  </div>

                  <div className="flex justify-between items-center p-4 bg-neutral-50 rounded-sm">
                    <div className="space-y-1">
                      <span className="text-[10px] uppercase font-bold text-neutral-400 tracking-widest block">Nội dung chuyển khoản</span>
                      <span className="text-sm font-mono font-bold text-black uppercase tracking-widest">BOO{selectedOrderForPayment.id.slice(-6).toUpperCase()}</span>
                    </div>
                    <button
                      onClick={() => copyToClipboard(`BOO${selectedOrderForPayment.id.slice(-6).toUpperCase()}`)}
                      className="p-3 bg-white border border-neutral-200 hover:border-black transition-all rounded-full group"
                    >
                      {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4 group-hover:scale-110 transition-transform" />}
                    </button>
                  </div>
                </div>

                <p className="text-[10px] text-neutral-400 italic leading-relaxed">
                  * Vui lòng sử dụng tính năng "Quét mã QR" trong ứng dụng ngân hàng để thanh toán nhanh và chính xác nhất.
                </p>

                <button
                  onClick={() => setSelectedOrderForPayment(null)}
                  className="premium-button w-full py-5 text-xs tracking-widest uppercase font-black"
                >
                  Xác nhận hoàn tất
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProfilePage;
