import { FastifyInstance } from "fastify";
import { dependencies } from "../../../main/dependencies";

export const pollRoutes = async (app: FastifyInstance) => {

  app.get<{ Params: { pollId: string } }>("/polls/:pollId/qrcode",
    async (req, reply) => {
      return dependencies.pollController.getQRCode(req, reply);
    }
  );

  app.post("/polls",
    {
      preHandler: async (req, reply) => {
        await dependencies.authMiddleware.handle(req, reply);
      },
    },
    async (req, reply) => {
      return dependencies.pollController.create(req, reply);
    }
  );

  app.post<{ Params: { pollId: string } }>(
    "/polls/:pollId/close",
    {
      preHandler: async (req, reply) => {
        await dependencies.authMiddleware.handle(req, reply);
      },
    },
    async (req, reply) => {
      return dependencies.pollController.close(req, reply);
    }
  );

  app.get<{ Params: { pollId: string } }>(
    "/polls/:pollId",
    {
      preHandler: async (req, reply) => {
        await dependencies.authMiddleware.handle(req, reply);
      },
    },
    async (req, reply) => {
      return dependencies.pollController.getDetails(req, reply);
    }
  );

  app.patch<{ Params: { pollId: string } }>(
    "/polls/:pollId/extend",
    {
      preHandler: async (req, reply) => {
        await dependencies.authMiddleware.handle(req, reply);
      },
    },
    async (req, reply) => {
      return dependencies.pollController.extend(req, reply);
    }
  );

  app.get<{ Params: { pollId: string } }>(
    "/polls/:pollId/results",
    {
      preHandler: async (req, reply) => {
        await dependencies.authMiddleware.handle(req, reply);
      },
    },
    async (req, reply) => {
      return dependencies.pollController.getResults(req, reply);
    }
  );

  app.get("/polls", async (req, reply) => {
    return dependencies.pollController.list(req, reply);
  });
};
