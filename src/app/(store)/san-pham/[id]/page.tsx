import React from 'react';
import { prisma } from '@/lib/db';
import { notFound } from 'next/navigation';
import { formatPrice } from '@/lib/utils';
// Use absolute paths to help module resolution
import ProductGallery from '@/app/(store)/san-pham/[id]/ProductGallery';
import ProductActions from '@/app/(store)/san-pham/[id]/ProductActions';
import { Shield, Truck, Star } from 'lucide-react';
import ProductCard from '@/components/home/ProductCard';

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

const PLACEHOLDER_IMAGE = '/images/placeholder.png';

export default async function ProductDetailPage({ params }: PageProps) {
  const { id } = await params;
  
  const product = await prisma.product.findUnique({
    where: { id },
  });

  if (!product) {
    notFound();
  }

  const getSafeImages = (imagesStr: string): string[] => {
    try {
      const parsed = JSON.parse(imagesStr);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
      return [PLACEHOLDER_IMAGE];
    } catch {
      return [PLACEHOLDER_IMAGE];
    }
  };

  const getSafeSingleImage = (imagesStr: string): string => {
    try {
      const parsed = JSON.parse(imagesStr);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed[0];
      }
      return PLACEHOLDER_IMAGE;
    } catch {
      return PLACEHOLDER_IMAGE;
    }
  };

  const images = getSafeImages(product.images);

  // Fetch related products (same category, excluding current)
  const relatedProducts = await prisma.product.findMany({
    where: {
      category: product.category,
      id: { not: product.id }
    },
    take: 4
  });

  return (
    <div className="container mx-auto px-6 pt-52 pb-32 animate-fade-in">
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumbs */}
        <nav className="mb-12 flex items-center gap-2 text-[12px] uppercase tracking-widest text-neutral-400">
          <a href="/" className="hover:text-black transition-colors">Trang chủ</a>
          <span>/</span>
          <a href="/san-pham" className="hover:text-black transition-colors">Sản phẩm</a>
          <span>/</span>
          <span className="text-black font-bold">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
          {/* Left: Image Gallery */}
          <div className="lg:col-span-7">
            <ProductGallery images={images} />
          </div>

          {/* Right: Product Info */}
          <div className="lg:col-span-5 space-y-12">
            <div>
              <div className="flex items-center gap-4 mb-4">
                <span className="text-accent text-[12px] font-bold uppercase tracking-[0.2em]">
                  {product.category || 'Atelier'}
                </span>
                <div className="h-px w-8 bg-neutral-200" />
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-neutral-900 border-none" />
                  ))}
                </div>
              </div>
              <h1 className="text-4xl md:text-5xl font-serif mb-6 leading-tight capitalize">{product.name}</h1>
              <p className="text-2xl font-serif text-neutral-900 italic">{formatPrice(product.price)}</p>
            </div>

            <div className="space-y-6">
              <p className="text-base font-light text-neutral-600 leading-relaxed max-w-md">
                {product.description || 'Sản phẩm cao cấp được thiết kế và chế tác thủ công với sự tỉ mỉ tối đa, mang lại cảm giác sang trọng và bền bỉ theo thời gian.'}
              </p>
              
              <div className="grid grid-cols-2 gap-8 py-8 border-y border-neutral-100">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-neutral-50 rounded-full flex items-center justify-center text-neutral-400">
                    <Shield className="w-5 h-5 flex-shrink-0" />
                  </div>
                  <div>
                    <span className="block text-[12px] font-bold uppercase tracking-widest">Bảo hành</span>
                    <span className="text-[12px] text-muted uppercase">12 Tháng chính hãng</span>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-neutral-50 rounded-full flex items-center justify-center text-neutral-400">
                    <Truck className="w-5 h-5 flex-shrink-0" />
                  </div>
                  <div>
                    <span className="block text-[12px] font-bold uppercase tracking-widest">Giao hàng</span>
                    <span className="text-[12px] text-muted uppercase">Miễn phí toàn quốc</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Client Components for interactive parts */}
            <ProductActions product={{
              id: product.id,
              name: product.name,
              price: product.price,
              image: images[0] || PLACEHOLDER_IMAGE
            }} />

            {/* Additional Info */}
            <div className="pt-8 space-y-8">
              <details className="group cursor-pointer">
                <summary className="flex items-center justify-between list-none py-4 border-b border-neutral-100">
                  <span className="text-[12px] font-bold uppercase tracking-[0.2em]">Chi tiết & Chất liệu</span>
                  <span className="group-open:rotate-180 transition-transform text-neutral-400">↓</span>
                </summary>
                <div className="py-6 text-sm font-light leading-loose text-neutral-500">
                  <ul className="list-disc list-inside space-y-2">
                    <li>Chất liệu cao cấp được chọn lọc kỹ lưỡng</li>
                    <li>Đường may tỉ mỉ, độ hoàn thiện cao</li>
                    <li>Thiết kế tối giản, hiện đại và vượt thời gian</li>
                    <li>Sản xuất tại Việt Nam bởi các nghệ nhân lành nghề</li>
                  </ul>
                </div>
              </details>
              
              <details className="group cursor-pointer">
                <summary className="flex items-center justify-between list-none py-4 border-b border-neutral-100">
                  <span className="text-[12px] font-bold uppercase tracking-[0.2em]">Vận chuyển & Đổi trả</span>
                  <span className="group-open:rotate-180 transition-transform text-neutral-400">↓</span>
                </summary>
                <div className="py-6 text-sm font-light leading-loose text-neutral-500">
                  <p>Chúng tôi cung cấp dịch vụ giao hàng tiêu chuẩn miễn phí cho tất cả các đơn hàng. Thời gian giao hàng dự kiến là 2-4 ngày làm việc.</p>
                  <p className="mt-4">Chính sách đổi trả trong vòng 15 ngày kể từ khi nhận hàng cho các sản phẩm còn nguyên tem mác.</p>
                </div>
              </details>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-40">
            <div className="mb-12">
              <span className="text-accent text-[12px] font-bold uppercase tracking-[0.2em] mb-2 block text-center lg:text-left text-accent">
                Khám phá thêm
              </span>
              <h2 className="text-4xl font-serif text-center lg:text-left">Có thể bạn sẽ thích</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={{
                  id: p.id,
                  name: p.name,
                  price: p.price,
                  image: getSafeSingleImage(p.images),
                  category: p.category || 'Atelier'
                }} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
