import { v2 as cloudinary } from 'cloudinary';
import { env } from '../env';
// dotenv.config();

cloudinary.config({
    cloud_name: env.CLOUDINARY_CLOUD_NAME,
    api_key: env.CLOUDINARY_API_KEY,
    api_secret: env.CLOUDINARY_API_SECRET,
});

export async function uploadImage(filePath: string): Promise<string> {
    try {
        const result = await cloudinary.uploader.upload(filePath, {
            folder: 'properties',
        });
        return result.secure_url; // URL da imagem no Cloudinary
    } catch (err) {
        console.error('Erro ao fazer upload para Cloudinary:', err);
        throw err;
    }
}
