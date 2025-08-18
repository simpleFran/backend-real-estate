// src/infra/http/routes/properties.routes.ts
import { FastifyInstance } from "fastify";
import { CreatePropertyController } from "../../../app/controllers/create-property-controller";
import { upload } from "../../../middlewares/upload-middleware";

export async function imagesRoutes(app: FastifyInstance) {
    // const uploadController = new CreatePropertyController();

    app.post(
        '/upload',
        { preHandler: upload.array('images') }, 
        uploadController.handle
    )

}