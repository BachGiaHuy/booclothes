import React from 'react';
import { prisma } from '@/lib/db';
import ProductCard from '@/components/home/ProductCard';

export default async function ProductsPage() {
  const products = await prisma.product.findMany({
    orderBy: { createdAt: 'desc' }
  });

  const getSafeImage = (imagesStr: string) => {
    try {
      const parsed = JSON.parse(imagesStr);
      return Array.isArray(parsed) ? parsed[0] : '/images/placeholder.png';
    } catch {
      return '/images/placeholder.png';
    }
  };

  return (
    <div className="container mx-auto px-6 pt-52 pb-32 min-h-screen animate-fade-in">
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="text-center mb-20 space-y-6">
          <span className="text-accent text-[10px] font-bold uppercase tracking-[0.4em]">Bộ sưu tập Atelier</span>
          <h1 className="text-5xl md:text-7xl font-serif">Tất cả sản phẩm</h1>
          <p className="text-muted font-light max-w-xl mx-auto leading-relaxed">
            Khám phá tinh hoa thời trang tối giản. Mỗi thiết kế là một sự kết hợp giữa chât liệu cao cấp và sự tinh xảo trong từng đường nét.
          </p>
        </div>

        {/* Filters Placeholder (for Premium feel) */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 py-4 border-y border-neutral-100 gap-6">
          <div className="flex items-center gap-8">
            <button className="text-[10px] uppercase tracking-widest font-bold hover:text-accent transition-colors flex items-center gap-2">
              Bộ lọc <span>↓</span>
            </button>
            <div className="hidden md:flex items-center gap-6">
              {['Nam', 'Nữ', 'Linen', 'Mới về'].map(cat => (
                <button key={cat} className="text-[10px] uppercase tracking-widest text-neutral-400 hover:text-black transition-colors">
                  {cat}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-4">
             <span className="text-[10px] uppercase tracking-widest text-neutral-400">{products.length} Sản phẩm</span>
             <select className="bg-transparent text-[10px] uppercase tracking-widest font-bold outline-none cursor-pointer">
               <option>Mới nhất</option>
               <option>Giá: Thấp đến Cao</option>
               <option>Giá: Cao đến Thấp</option>
             </select>
          </div>
        </div>

        {/* Product Grid */}
        {products.length === 0 ? (
          <div className="py-40 text-center">
            <p className="text-muted italic">Hiện chưa có sản phẩm nào trong bộ sưu tập.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
            {products.map((product) => (
              <ProductCard 
                key={product.id} 
                product={{
                  id: product.id,
                  name: product.name,
                  price: product.price,
                  image: getSafeImage(product.images),
                  category: product.category || 'Atelier'
                }} 
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
