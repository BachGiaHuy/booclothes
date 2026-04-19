import Hero from "@/components/home/Hero";
import CircleNav from "@/components/home/CircleNav";
import BrandValues from "@/components/home/BrandValues";
import CategorySection from "@/components/home/CategorySection";
import ProductCard from "@/components/home/ProductCard";
import InstagramFeed from "@/components/home/InstagramFeed";
import Newsletter from "@/components/home/Newsletter";
import { prisma } from "@/lib/db";

export default async function Home() {
  const featuredProducts = await prisma.product.findMany({
    take: 8,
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
    <div className="flex flex-col w-full bg-white">
      {/* 1. High-Impact Slider */}
      <Hero />
      
      {/* 2. Quick Category Navigation (Coolmate Style) */}
      <CircleNav />

      {/* 3. Luxury Brand Pillars */}
      <BrandValues />
      
      {/* 4. Elegant Product Showcase (Editor's Choice) */}
      <section className="py-32 bg-[#fdfdfd]">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
            <div className="max-w-2xl">
              <span className="text-accent font-bold tracking-[0.4em] uppercase text-[10px] mb-4 block">
                Editor's Choice
              </span>
              <h2 className="text-4xl md:text-6xl font-serif leading-tight">Tuyển tập <br /> <span className="italic text-accent">Nổi bật</span></h2>
            </div>
            <a 
              href="/san-pham" 
              className="text-[10px] font-black tracking-[0.2em] uppercase border-b border-black pb-2 hover:text-accent hover:border-accent transition-all inline-block"
            >
              Khám phá tất cả
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
            {featuredProducts.map((product) => (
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

          {featuredProducts.length === 0 && (
            <div className="py-24 text-center">
              <p className="font-serif italic text-muted text-lg">Sản phẩm mới đang được chế tác...</p>
            </div>
          )}
        </div>
      </section>

      {/* 5. Visual Category Collections */}
      <CategorySection />

      {/* 6. Social Proof & Customer Community (New) */}
      <InstagramFeed />

      {/* 7. Newsletter Subscription */}
      <Newsletter />
    </div>
  );
}
