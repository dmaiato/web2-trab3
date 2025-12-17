import { dependencies } from "../../../main/dependencies";
export const authRoutes = async (app) => {
    app.post("/api/v1/login", async (req, reply) => {
        return dependencies.authController.login(req, reply);
    });
    app.post("/api/v1/register", async (req, reply) => {
        return dependencies.authController.register(req, reply);
    });
};
