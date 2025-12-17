import { dependencies } from "../../../main/dependencies";
export const userRoutes = async (app) => {
    app.get("/api/v1/me/polls/created", {
        preHandler: async (req, reply) => {
            await dependencies.authMiddleware.handle(req, reply);
        },
    }, async (req, reply) => {
        return dependencies.userController.getCreatedPolls(req, reply);
    });
    app.get("/api/v1/me/polls/voted", {
        preHandler: async (req, reply) => {
            await dependencies.authMiddleware.handle(req, reply);
        },
    }, async (req, reply) => {
        return dependencies.userController.getVotedPolls(req, reply);
    });
};
