import { ImagesRepository } from "../../repositories/images-repository";
import { PropertiesRepository } from "../../repositories/properties-repository";
import { UploadImagesDTO } from "./upload-images-dto";



export class UploadImagesUseCase {

    constructor(private imagesRepository: ImagesRepository, 
        private propertiesRepository: PropertiesRepository) { }

    async execute({propertyId,files}: UploadImagesDTO) {

        //1. Cloudinary Upload
        const urls = await this.imagesRepository.upload(files)

        //2. Save in persistence layer bind to Property
        const property = await this.propertiesRepository.addImages(data.propertyId,urls)
        
        return urls; // o retorno vai ser de que tipo?
    }
}