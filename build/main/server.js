import "dotenv/config";
import Fastify from "fastify";
import { dependencies } from "./dependencies";
import { notFoundHandler } from "../infra/handlers/not-found-handler";
import { registerRoutes } from "../interface/http/routes";
const app = Fastify();
// Handlers
app.setNotFoundHandler(notFoundHandler);
// Health Check Routes
app.get("/", async (req, reply) => {
    return reply.send({
        statusCode: 200,
        message: "OK",
        timestamp: new Date().toISOString(),
    });
});
app.get("/me", {
    preHandler: async (req, reply) => {
        await dependencies.authMiddleware.handle(req, reply);
    },
}, async (req, reply) => {
    const user = req.user;
    return reply.status(200).send({
        message: "Authenticated user",
        user: {
            id: user.sub,
            email: user.email,
            name: user.name,
        },
    });
});
// Register all routes
registerRoutes(app);
app.addHook("onClose", async () => {
    await dependencies.prisma.$disconnect();
    await dependencies.pool.end();
});
app
    .listen({ port: 3333 })
    .then(() => {
    console.log("Server running at http://localhost:3333");
})
    .catch((err) => {
    console.error("Erro ao iniciar servidor:", err);
    process.exit(1);
});
