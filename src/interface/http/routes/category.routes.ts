import { FastifyInstance } from "fastify";
import { dependencies } from "../../../main/dependencies";

export const categoryRoutes = async (app: FastifyInstance) => {
  app.get("/categories", async (req, reply) => {
    return dependencies.categoryController.listCategories(req, reply);
  });
};