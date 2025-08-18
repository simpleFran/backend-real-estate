// src/infra/http/routes/properties.routes.ts
import { FastifyInstance } from "fastify";
import { CreatePropertyController } from "../../../app/controllers/create-property-controller";
import { UploadImagesController } from "../../../app/controllers/upload-images-controller";
import multer from 'fastify-multer'



export async function propertiesRoutes(app: FastifyInstance) {
    const createPropertyController = new CreatePropertyController();
    const uploadImagesController = new UploadImagesController();

    // Config do multer (local temp antes do Cloudinary)
    const upload = multer({ dest: "uploads/" });
    
    app.post(
        "/",
        createPropertyController.handle
    )

    // Upload de imagens para a property
    app.post(
        "/:id/images",
        { preHandler: upload.array("images") },
        uploadImagesController.handle
    );
}





