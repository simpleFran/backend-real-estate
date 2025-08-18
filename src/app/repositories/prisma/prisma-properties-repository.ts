
import { prisma } from "../../../lib/prisma";
import { CreatePropertyDTO, PropertiesRepository, PropertyWithImages } from "../properties-repository";

export class PrismaPropertiesRepository implements PropertiesRepository {
    async create(data: CreatePropertyDTO): Promise<PropertyWithImages> {
        return prisma.property.create({
            data: {
                title: data.title,
                description: data.description,
                price: data.price,
                purpose: data.purpose,
                type: data.type,
                city: data.city,
                country: data.country,
                address: data.address,
                area: data.area,
                rooms: data.rooms,
                baths: data.baths,
                images: {
                    create: data.images?.map(url => ({ url })) || [],
                }
            },
            include: {
                images: true
            }
        });
    }
    async addImages(propertyId: string, urls: string[]): Promise<void> {
        await prisma.property.update({
            where: { id: propertyId },
            data: {
                images: {
                    create: urls.map((url) => ({ url })),
                },
            },
            include: { images: true },
        });
    }

}
