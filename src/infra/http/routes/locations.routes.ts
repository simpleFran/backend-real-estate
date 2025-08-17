import { FastifyInstance } from "fastify";
import { prisma } from "../lib/prisma";
import { z } from "zod";
import { LocationLevel } from "@prisma/client";

export async function locationsRoutes(app: FastifyInstance) {
    // GET /locations/auto-complete?q=...&level=CITY
    app.get("/locations/auto-complete", async (req, reply) => {
        const query = z.object({
            q: z.string().min(1),
            level: z.nativeEnum(LocationLevel).optional(),
            limit: z.coerce.number().default(10),
        }).parse(req.query);

        const where: any = {
            name: { contains: query.q, mode: "insensitive" },
        };
        if (query.level) where.level = query.level;

        const items = await prisma.location.findMany({
            where,
            take: query.limit,
            orderBy: { name: "asc" },
        });

        return {
            hits: items.map((l) => ({
                id: l.id,
                name: l.name,
                level: l.level,
                parentId: l.parentId,
            })),
        };
    });
}
