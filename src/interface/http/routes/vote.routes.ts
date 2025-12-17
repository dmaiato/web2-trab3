import { FastifyInstance } from "fastify";
import { dependencies } from "../../../main/dependencies";

export const voteRoutes = async (app: FastifyInstance) => {
  app.post<{ Params: { pollId: string } }>(
    "/polls/:pollId/votes",
    {
      preHandler: async (req, reply) => {
        await dependencies.authMiddleware.handle(req, reply);
      },
    },
    async (req, reply) => {
      return dependencies.voteController.vote(req, reply);
    }
  );
};
