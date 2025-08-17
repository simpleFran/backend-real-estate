// src/infra/http/routes/properties.routes.ts
import { FastifyInstance } from "fastify";
import { CreatePropertyController } from "../../../app/controllers/create-property-controller";

export async function propertiesRoutes(app: FastifyInstance) {
    const createPropertyController = new CreatePropertyController();

    app.post(
        "/",
        createPropertyController.handle
    )

}