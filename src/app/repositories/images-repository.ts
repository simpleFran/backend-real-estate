export interface ImagesRepository {
    upload(files: Express.Multer.File[]): Promise<string[]>;
}
