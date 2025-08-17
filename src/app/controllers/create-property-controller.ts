
import { FastifyReply, FastifyRequest } from "fastify";
import { PrismaPropertiesRepository } from "../repositories/prisma/prisma-properties-repository";
import { CreatePropertyUseCase } from "../use-cases/create-property-use-case";
import { Purpose } from "@prisma/client";
import { CreatePropertyDTO } from "../repositories/properties-repository";
import { createPropertySchema } from "./create-property-schema";


export class CreatePropertyController {
    async handle(request: FastifyRequest, reply: FastifyReply) {
        // 🔹 Validação dos dados
        const parsed = createPropertySchema.safeParse(request.body);

        if (!parsed.success) {
            // Retorna erros estruturados amigáveis
            return reply.status(400).send({ errors: parsed.error.format() });
        }

        const data = parsed.data;

        // 🔹 Chamando UseCase + Repository
        const prismaPropertiesRepository = new PrismaPropertiesRepository();
        const createPropertyUseCase = new CreatePropertyUseCase(prismaPropertiesRepository);

        try {
            const property = await createPropertyUseCase.execute({
                ...data,
                purpose: data.purpose as Purpose // garantimos enum do Prisma
            });

            // 🔹 Retorna o objeto criado
            return reply.status(201).send(property);
        } catch (error) {
            console.error("Erro ao criar Propriedade:", error);
            return reply.status(500).send({ message: "Erro interno do servidor" });
        }
    }
}

