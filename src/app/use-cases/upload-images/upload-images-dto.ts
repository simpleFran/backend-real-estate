export interface UploadImagesDTO {
    propertyId:string;
    files: Express.Multer.File[];
}
