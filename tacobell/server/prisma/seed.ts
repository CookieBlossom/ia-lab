import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting seed...');

  // 1. Limpiar datos existentes
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.favorite.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();
  await prisma.user.deleteMany();

  // 2. Crear usuarios
  const adminPassword = await bcrypt.hash('admin123', 10);
  const customerPassword = await bcrypt.hash('test123', 10);

  const admin = await prisma.user.create({
    data: {
      name: 'Admin Taco Bell',
      email: 'admin@tacobell.com',
      passwordHash: adminPassword,
      role: 'ADMIN',
    },
  });

  const customer = await prisma.user.create({
    data: {
      name: 'Cliente Prueba',
      email: 'test@test.com',
      passwordHash: customerPassword,
      role: 'CUSTOMER',
      phone: '+52 555 123 4567',
      address: 'Av. Reforma 123, CDMX',
    },
  });

  console.log('✅ Users created');

  // 3. Crear categorías
  const categories = await Promise.all([
    prisma.category.create({
      data: {
        name: 'Tacos',
        slug: 'tacos',
        imageUrl: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&h=400&fit=crop',
        sortOrder: 1,
      },
    }),
    prisma.category.create({
      data: {
        name: 'Burritos',
        slug: 'burritos',
        imageUrl: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400&h=400&fit=crop',
        sortOrder: 2,
      },
    }),
    prisma.category.create({
      data: {
        name: 'Especialidades',
        slug: 'especialidades',
        imageUrl: 'https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?w=400&h=400&fit=crop',
        sortOrder: 3,
      },
    }),
    prisma.category.create({
      data: {
        name: 'Nachos',
        slug: 'nachos',
        imageUrl: 'https://images.unsplash.com/photo-1582169296194-e4d644c48063?w=400&h=400&fit=crop',
        sortOrder: 4,
      },
    }),
    prisma.category.create({
      data: {
        name: 'Bebidas',
        slug: 'bebidas',
        imageUrl: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400&h=400&fit=crop',
        sortOrder: 5,
      },
    }),
    prisma.category.create({
      data: {
        name: 'Postres',
        slug: 'postres',
        imageUrl: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400&h=400&fit=crop',
        sortOrder: 6,
      },
    }),
  ]);

  console.log('✅ Categories created');

  // 4. Crear productos
  const [tacos, burritos, especialidades, nachos, bebidas, postres] = categories;

  const products = await Promise.all([
    // TACOS
    prisma.product.create({
      data: {
        name: 'Crunchy Taco',
        description: 'Tortilla crujiente, carne sazonada, lechuga, queso y salsa',
        price: 3.99,
        imageUrl: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=600&h=400&fit=crop',
        badge: 'BESTSELLER',
        rating: 4.9,
        isAvailable: true,
        isFeatured: true,
        categoryId: tacos.id,
      },
    }),
    prisma.product.create({
      data: {
        name: 'Soft Taco',
        description: 'Tortilla suave de harina, carne, queso, lechuga y tomate',
        price: 4.29,
        imageUrl: 'https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?w=600&h=400&fit=crop',
        badge: 'POPULAR',
        rating: 4.7,
        isAvailable: true,
        isFeatured: true,
        categoryId: tacos.id,
      },
    }),
    prisma.product.create({
      data: {
        name: 'Taco Supreme',
        description: 'Taco crujiente con crema agria, tomate, lechuga, queso y carne',
        price: 4.99,
        imageUrl: 'https://images.unsplash.com/photo-1613514785940-daed07799d9b?w=600&h=400&fit=crop',
        rating: 4.8,
        isAvailable: true,
        isFeatured: false,
        categoryId: tacos.id,
      },
    }),

    // BURRITOS
    prisma.product.create({
      data: {
        name: 'Bean Burrito',
        description: 'Frijoles refritos, queso y salsa en tortilla de harina',
        price: 3.49,
        imageUrl: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=600&h=400&fit=crop',
        rating: 4.5,
        isAvailable: true,
        isFeatured: false,
        categoryId: burritos.id,
      },
    }),
    prisma.product.create({
      data: {
        name: 'Beefy 5-Layer Burrito',
        description: 'Carne, frijoles, queso, crema agria y salsa en tortilla grande',
        price: 5.49,
        imageUrl: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=600&h=400&fit=crop',
        badge: 'BESTSELLER',
        rating: 4.9,
        isAvailable: true,
        isFeatured: true,
        categoryId: burritos.id,
      },
    }),

    // ESPECIALIDADES
    prisma.product.create({
      data: {
        name: 'Quesadilla',
        description: 'Tortilla de harina rellena de queso derretido con opción de carne',
        price: 5.99,
        imageUrl: 'https://images.unsplash.com/photo-1618040996337-56904b7850b9?w=600&h=400&fit=crop',
        badge: 'POPULAR',
        rating: 4.7,
        isAvailable: true,
        isFeatured: true,
        categoryId: especialidades.id,
      },
    }),
    prisma.product.create({
      data: {
        name: 'Chicken Quesadilla',
        description: 'Pollo a la parrilla con queso derretido en tortilla crujiente',
        price: 6.49,
        imageUrl: 'https://images.unsplash.com/photo-1618040996337-56904b7850b9?w=600&h=400&fit=crop',
        rating: 4.8,
        isAvailable: true,
        isFeatured: false,
        categoryId: especialidades.id,
      },
    }),

    // NACHOS
    prisma.product.create({
      data: {
        name: 'Nachos BellGrande',
        description: 'Nachos con carne, frijoles, crema agria, queso y tomate',
        price: 6.99,
        imageUrl: 'https://images.unsplash.com/photo-1582169296194-e4d644c48063?w=600&h=400&fit=crop',
        badge: 'SAVE 15%',
        rating: 4.6,
        isAvailable: true,
        isFeatured: true,
        categoryId: nachos.id,
      },
    }),

    // BEBIDAS
    prisma.product.create({
      data: {
        name: 'Mountain Dew Baja Blast',
        description: 'Refresco tropical exclusivo de Taco Bell, 20oz',
        price: 2.49,
        imageUrl: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=600&h=400&fit=crop',
        badge: 'POPULAR',
        rating: 4.9,
        isAvailable: true,
        isFeatured: true,
        categoryId: bebidas.id,
      },
    }),
    prisma.product.create({
      data: {
        name: 'Agua Fresca',
        description: 'Bebida refrescante de frutas naturales, 20oz',
        price: 1.99,
        imageUrl: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=600&h=400&fit=crop',
        rating: 4.5,
        isAvailable: true,
        isFeatured: false,
        categoryId: bebidas.id,
      },
    }),

    // POSTRES
    prisma.product.create({
      data: {
        name: 'Cinnamon Twists',
        description: 'Crujientes rollos de canela con azúcar, el postre clásico',
        price: 1.49,
        imageUrl: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=600&h=400&fit=crop',
        badge: 'BESTSELLER',
        rating: 4.8,
        isAvailable: true,
        isFeatured: true,
        categoryId: postres.id,
      },
    }),
    prisma.product.create({
      data: {
        name: 'Churros',
        description: 'Churros crujientes con salsa de chocolate para dippear',
        price: 2.29,
        imageUrl: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=600&h=400&fit=crop',
        rating: 4.7,
        isAvailable: true,
        isFeatured: false,
        categoryId: postres.id,
      },
    }),
  ]);

  console.log('✅ Products created');

  // 5. Crear algunos favoritos para el cliente de prueba
  await prisma.favorite.createMany({
    data: [
      { userId: customer.id, productId: products[0].id }, // Crunchy Taco
      { userId: customer.id, productId: products[4].id }, // Beefy 5-Layer
      { userId: customer.id, productId: products[8].id }, // Baja Blast
    ],
  });

  console.log('✅ Favorites created');

  console.log('\n🎉 Seed completed successfully!');
  console.log('\n📋 Test credentials:');
  console.log('   Admin:    admin@tacobell.com / admin123');
  console.log('   Customer: test@test.com / test123');
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });