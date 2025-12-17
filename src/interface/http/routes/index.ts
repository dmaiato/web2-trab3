import { FastifyInstance } from "fastify";
import { authRoutes } from "./auth.routes";
import { pollRoutes } from "./poll.routes";
import { userRoutes } from "./user.routes";
import { voteRoutes } from "./vote.routes";
import { categoryRoutes } from "./category.routes";

export const registerRoutes = async (app: FastifyInstance) => {
  app.register(authRoutes);
  app.register(pollRoutes);
  app.register(userRoutes);
  app.register(voteRoutes);
  app.register(categoryRoutes);
};