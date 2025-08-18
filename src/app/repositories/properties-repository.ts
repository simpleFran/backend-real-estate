import { Property, Purpose, Prisma } from "@prisma/client";

//input type
export interface CreatePropertyDTO {
    title: string;
    description: string;
    price: number;
    purpose: Purpose;
    type: string;
    city: string;
    country?: string;
    address?: string;
    area?: number;
    rooms?: number;
    baths?: number;
    images?: string[];
}
//output type
export type PropertyWithImages = Prisma.PropertyGetPayload<{
    include: { images: true };
}>;

export interface PropertiesRepository {
    create(data: CreatePropertyDTO): Promise<PropertyWithImages>;
    addImages(propertyId:string,urls:string[]): Promise<void>
}
