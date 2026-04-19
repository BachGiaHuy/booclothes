const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('Seeding data...');

  // Create a user
  const user = await prisma.user.upsert({
    where: { email: 'guest@example.com' },
    update: {},
    create: {
      name: 'Guest User',
      email: 'guest@example.com',
      phone: '0901234567',
    },
  });

  // Clear existing data
  await prisma.product.deleteMany();
  
  // Create Multiple Products
  const productsData = [
    {
      name: 'Sơ mi Linen Cổ điển',
      description: 'Áo sơ mi vải linen cao cấp, thoáng mát và sang trọng cho mùa hè.',
      price: 1250000,
      stock: 50,
      category: 'Nam',
      images: JSON.stringify(['/images/men-category.png']),
    },
    {
      name: 'Váy Lụa Quấn Atelier',
      description: 'Váy lụa quấn thiết kế tinh tế, tôn dáng và mềm mại cho các buổi tiệc.',
      price: 2450000,
      stock: 30,
      category: 'Nữ',
      images: JSON.stringify(['/images/women-category.png']),
    },
    {
      name: 'Áo Blazer Tối giản',
      description: 'Áo Blazer phong cách tối giản, phù hợp cho mọi hoàn cảnh công sở.',
      price: 3200000,
      stock: 20,
      category: 'Nam',
      images: JSON.stringify(['/images/hero.png']),
    },
    {
      name: 'Quần Tây May đo Premium',
      description: 'Quần tây may đo thủ công với chất liệu vải nhập khẩu từ Ý.',
      price: 1850000,
      stock: 40,
      category: 'Nam',
      images: JSON.stringify(['/images/men-category.png']),
    },
    {
      name: 'Váy Linen Dáng Suông',
      description: 'Váy linen dáng suông, thoải mái và thanh lịch cho dạo phố.',
      price: 1650000,
      stock: 35,
      category: 'Nữ',
      images: JSON.stringify(['/images/women-category.png']),
    },
    {
      name: 'Áo Len Cashmere Cao cấp',
      description: 'Áo len Cashmere siêu mềm mại, giữ ấm tuyệt đối cho mùa đông.',
      price: 4500000,
      stock: 15,
      category: 'Unisex',
      images: JSON.stringify(['/images/hero.png']),
    },
    {
      name: 'Túi Da Du lịch Weekend',
      description: 'Túi xách da thật thủ công cho những chuyến đi ngắn ngày.',
      price: 5800000,
      stock: 10,
      category: 'Phụ kiện',
      images: JSON.stringify(['/images/men-category.png']),
    },
    {
      name: 'Sơ mi Oxford Cotton',
      description: 'Áo sơ mi Oxford cotton cao cấp, bền bỉ và lịch sự cho quý ông.',
      price: 950000,
      stock: 100,
      category: 'Nam',
      images: JSON.stringify(['/images/hero.png']),
    }
  ];

  const createdProducts = [];
  for (const productData of productsData) {
    const p = await prisma.product.create({ data: productData });
    createdProducts.push(p);
  }

  // Create an order for the first product
  const order = await prisma.order.create({
    data: {
      userId: user.id,
      totalAmount: createdProducts[0].price,
      status: 'shipped',
      customerPhone: '0901234567',
      shippingAddress: JSON.stringify({
        address: '123 Fashion St',
        city: 'Ho Chi Minh City',
      }),
      trackingUpdates: {
        create: [
          { status: 'pending', description: 'Đơn hàng đã được đặt thành công' },
          { status: 'processing', description: 'Đang chuẩn bị hàng tại kho HN' },
          { status: 'shipped', description: 'Đã giao cho đơn vị vận chuyển' },
        ],
      },
      warranties: {
        create: {
          productId: createdProducts[0].id,
          serialNumber: `BC-LINEN-${Math.floor(Math.random() * 1000000)}`,
          startDate: new Date(),
          endDate: new Date(new Date().setFullYear(new Date().getFullYear() + 1)),
          status: 'active',
        },
      },
    },
  });

  console.log('Seeding complete!', { 
    productsCount: createdProducts.length,
    orderId: order.id 
  });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
