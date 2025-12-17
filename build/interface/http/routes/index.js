import { authRoutes } from "./auth.routes";
import { pollRoutes } from "./poll.routes";
import { userRoutes } from "./user.routes";
import { voteRoutes } from "./vote.routes";
export const registerRoutes = async (app) => {
    app.register(authRoutes);
    app.register(pollRoutes);
    app.register(userRoutes);
    app.register(voteRoutes);
};
