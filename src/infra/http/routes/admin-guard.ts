import { FastifyRequest, FastifyReply } from "fastify";
import { env } from "../env";

export function adminGuard(req: FastifyRequest, reply: FastifyReply, done: () => void) {
    const token = req.headers["x-admin-token"];
    if (token !== env.ADMIN_TOKEN) {
        reply.code(401).send({ error: "Unauthorized" });
        return;
    }
    done();
}
