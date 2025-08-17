// prisma/seed.ts
import { PrismaClient, Purpose } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    console.log('🌱 Seeding database...');

    await prisma.property.deleteMany();
    await prisma.propertyImage.deleteMany();

    const properties = [
        {
            title: 'Apartamento Moderno no Centro ótima opção',
            description: 'Apartamento com vista incrível, totalmente mobiliado.',
            price: 450000,
            purpose: Purpose.FOR_SALE, // ✅ Agora usando enum
            type: 'apartment',
            city: 'Uruguaiana',
            country: 'Brasil',
            address: 'Av. Borges de Medeiros, 500',
            area: 80,
            rooms: 2,
            baths: 2,
            images: {
                create: [
                    { url: 'https://via.placeholder.com/800x600?text=Apartamento+1' },
                    { url: 'https://via.placeholder.com/800x600?text=Sala' },
                ]
            }
        },
        {
            title: 'Another House Aconchegante com Jardim',
            description: 'Another Linda casa com jardim amplo, ideal para famílias.',
            price: 2500,
            purpose: Purpose.FOR_RENT, // ✅ Enum
            type: 'house',
            city: 'Uruguaiana',
            country: 'Brasil',
            address: 'Rua das Flores, 123',
            area: 150,
            rooms: 3,
            baths: 2,
            images: {
                create: [
                    { url: 'https://via.placeholder.com/800x600?text=Casa' },
                    { url: 'https://via.placeholder.com/800x600?text=Quintal' },
                ]
            }
        },
        {
            title: 'Casa com Jardim de carta a domingo',
            description: 'Linda casa com jardim amplo, ideal para famílias.',
            price: 3200,
            purpose: Purpose.FOR_RENT, // ✅ Enum
            type: 'house',
            city: 'Uruguaiana',
            country: 'Brasil',
            address: 'Rua das Flores, 456',
            area: 150,
            rooms: 3,
            baths: 2,
            images: {
                create: [
                    { url: 'https://via.placeholder.com/800x600?text=Casa' },
                    { url: 'https://via.placeholder.com/800x600?text=Quintal' },
                ]
            }
        }
    ];

    for (const property of properties) {
        await prisma.property.create({ data: property });
    }

    console.log('✅ Seed concluído!');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
