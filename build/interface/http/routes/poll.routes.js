import { dependencies } from "../../../main/dependencies";
export const pollRoutes = async (app) => {
    app.get("/api/v1/polls/:pollId/qrcode", async (req, reply) => {
        return dependencies.pollController.getQRCode(req, reply);
    });
    app.post("/api/v1/polls", {
        preHandler: async (req, reply) => {
            await dependencies.authMiddleware.handle(req, reply);
        },
    }, async (req, reply) => {
        return dependencies.pollController.create(req, reply);
    });
    app.post("/api/v1/polls/:pollId/close", {
        preHandler: async (req, reply) => {
            await dependencies.authMiddleware.handle(req, reply);
        },
    }, async (req, reply) => {
        return dependencies.pollController.close(req, reply);
    });
    app.get("/api/v1/polls/:pollId", {
        preHandler: async (req, reply) => {
            await dependencies.authMiddleware.handle(req, reply);
        },
    }, async (req, reply) => {
        return dependencies.pollController.getDetails(req, reply);
    });
    app.patch("/api/v1/polls/:pollId/extend", {
        preHandler: async (req, reply) => {
            await dependencies.authMiddleware.handle(req, reply);
        },
    }, async (req, reply) => {
        return dependencies.pollController.extend(req, reply);
    });
    app.get("/api/v1/polls/:pollId/results", {
        preHandler: async (req, reply) => {
            await dependencies.authMiddleware.handle(req, reply);
        },
    }, async (req, reply) => {
        return dependencies.pollController.getResults(req, reply);
    });
    app.get("/api/v1/polls", async (req, reply) => {
        return dependencies.pollController.list(req, reply);
    });
};
