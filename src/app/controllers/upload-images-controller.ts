// src/app/controllers/upload-images-controller.ts
import { FastifyReply, FastifyRequest } from "fastify";
import { PrismaPropertiesRepository } from "../repositories/prisma/prisma-properties-repository";
import { UploadImagesUseCase } from "../use-cases/upload-images/upload-images-use-case";

export class UploadImagesController {
    async handle(request: FastifyRequest, reply: FastifyReply) {
        try {

            const { id } = request.params as { id: string };

            // cast para o tipo esperado
            const files = (request as FastifyRequest & { files: Express.Multer.File[] }).files;

            if (!files || files.length === 0) {
                return reply.status(400).send({ error: "Nenhum arquivo enviado." });
            }

            const propertiesRepository = new PrismaPropertiesRepository();
            const uploadImagesUseCase = new UploadImagesUseCase(propertiesRepository);

            const uploadedUrls = await uploadImagesUseCase.execute({
                propertyId: id,
                files,
            });

            return reply.status(201).send({ message: "Imagens enviadas com sucesso.", urls:uploadedUrls });

        } catch (error) {

        }

    }
}
