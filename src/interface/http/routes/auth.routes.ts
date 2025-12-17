import { FastifyInstance } from "fastify";
import { dependencies } from "../../../main/dependencies";

export const authRoutes = async (app: FastifyInstance) => {
  app.post("/auth/login", async (req, reply) => {
    return dependencies.authController.login(req, reply);
  });
  app.post("/auth/register", async (req, reply) => {
    return dependencies.authController.register(req, reply);
  });
};
