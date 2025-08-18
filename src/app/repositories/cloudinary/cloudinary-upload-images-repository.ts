import { uploadImage } from "../../../providers/cloudinary-provider";
import { ImagesRepository } from "../images-repository";



export class CloudinaryImagesRepository implements ImagesRepository {
    async upload(files: Express.Multer.File[]): Promise<string[]> {
        const urls = [];
        for (const file of files) {
            const url = await uploadImage(file.path);
            urls.push(url)
        }
        return urls;
    }



}