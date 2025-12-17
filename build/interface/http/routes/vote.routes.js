import { dependencies } from "../../../main/dependencies";
export const voteRoutes = async (app) => {
    app.post("/api/v1/polls/:pollId/votes", {
        preHandler: async (req, reply) => {
            await dependencies.authMiddleware.handle(req, reply);
        },
    }, async (req, reply) => {
        return dependencies.voteController.vote(req, reply);
    });
};
