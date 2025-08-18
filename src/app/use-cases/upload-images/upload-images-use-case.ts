import { uploadImage } from "../../../providers/cloudinary-provider";
import { PropertiesRepository } from "../../repositories/properties-repository";
import { UploadImagesDTO } from "./upload-images-dto";
import fs from 'fs/promises'


export class UploadImagesUseCase {

    constructor(private propertiesRepository: PropertiesRepository) { }

    async execute({ propertyId, files }: UploadImagesDTO) {


        const uploadedUrls: string[] = [];

        for (const file of files) {
            // 1. Upload cada imagem no Cloudinary
            try {
                const url = await uploadImage(file.path);
                uploadedUrls.push(url)

                //2. Exclui arquivo temporário.
                await fs.unlink(file.path);
                console.log(`🗑️ Arquivo temporário removido: ${file.path}`)

            } catch (err) {
                console.log(`Erro ao processar arquvio ${file}`, err)
            }
        }

        //3. Salva URLs no banco (tabela Images relacionada à Property)

        await this.propertiesRepository.addImages(propertyId, uploadedUrls);

        return uploadedUrls;
    }
}