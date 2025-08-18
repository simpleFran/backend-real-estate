import Fastify from 'fastify';

import multipart from "@fastify/multipart";
import { env } from './env';
import { propertiesRoutes } from './infra/http/routes/properties.routes';

const app = Fastify()

// registra suporte a multipart
app.register(multipart);



app.register(propertiesRoutes, { prefix: "/api/v1/properties" });

const startServer = async () => {


    try {
        app.listen({
            port: env.PORT
        })
        console.log("🏠 Servidor Real Estate rodando em http://localhost:3333");
    } catch (error) {

        console.log("Erro ao iniciar servidor Real Estate", error)
        process.exit(0)

    }

}

startServer();