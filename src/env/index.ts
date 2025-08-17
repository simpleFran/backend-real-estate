import "dotenv/config";
import z from "zod";

const envSchema = z.object({
    DATABASE_URL: z.string().url(),
    CLOUDINARY_CLOUD_NAME: z.string(),
    CLOUDINARY_API_KEY: z.string(),
    CLOUDINARY_API_SECRET: z.string(),
    ADMIN_TOKEN: z.string().min(10),
    PORT: z.coerce.number().default(3333),
});

const _env = envSchema.safeParse(process.env);

if (!_env.success) {
    console.error("Variáveis de ambiente inválidas.", _env.error.format());
    throw new Error("Env inválido");
}

export const env = _env.data;
