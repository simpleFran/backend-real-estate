import z from "zod";

// Schema de validação com Zod
export const createPropertySchema = z.object({
    title: z.string().min(3),
    description: z.string().min(10),
    price: z.number().positive(),
    purpose: z.enum(["FOR_SALE", "FOR_RENT"]),
    type: z.string(),
    city: z.string(),
    country: z.string().optional(),
    address: z.string().optional(),
    area: z.number().optional(),
    rooms: z.number().optional(),
    baths: z.number().optional(),
    images: z.array(z.string().url()).optional()
});