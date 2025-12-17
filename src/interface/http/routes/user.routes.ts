import { FastifyInstance } from "fastify";
import { dependencies } from "../../../main/dependencies";

export const userRoutes = async (app: FastifyInstance) => {
  app.get(
    "/me/polls/created",
    {
      preHandler: async (req, reply) => {
        await dependencies.authMiddleware.handle(req, reply);
      },
    },
    async (req, reply) => {
      return dependencies.userController.getCreatedPolls(req, reply);
    }
  );
  app.get(
    "/me/polls/voted",
    {
      preHandler: async (req, reply) => {
        await dependencies.authMiddleware.handle(req, reply);
      },
    },
    async (req, reply) => {
      return dependencies.userController.getVotedPolls(req, reply);
    }
  );
};
