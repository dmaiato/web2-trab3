import { paginationSchema } from "../zod-schemas/zod-user";
export class UserController {
    constructor(getUserCreatedPollsUseCase, getUserVotedPollsUseCase) {
        this.getUserCreatedPollsUseCase = getUserCreatedPollsUseCase;
        this.getUserVotedPollsUseCase = getUserVotedPollsUseCase;
    }
    async getCreatedPolls(request, reply) {
        try {
            const user = request.user;
            if (!user || !user.sub) {
                return reply.status(401).send({ message: "Unauthorized" });
            }
            const query = paginationSchema.parse(request.query);
            const result = await this.getUserCreatedPollsUseCase.execute({
                userId: user.sub,
                page: query.page,
                limit: query.limit,
            });
            return reply.status(200).send(result);
        }
        catch (err) {
            if (err.name === "ZodError") {
                return reply.status(400).send({
                    message: "Validation error",
                    errors: err.errors,
                });
            }
            return reply.status(400).send({ message: err.message });
        }
    }
    async getVotedPolls(request, reply) {
        try {
            const user = request.user;
            if (!user || !user.sub) {
                return reply.status(401).send({ message: "Unauthorized" });
            }
            const query = paginationSchema.parse(request.query);
            const result = await this.getUserVotedPollsUseCase.execute({
                userId: user.sub,
                page: query.page,
                limit: query.limit,
            });
            return reply.status(200).send(result);
        }
        catch (err) {
            if (err.name === "ZodError") {
                return reply.status(400).send({
                    message: "Validation error",
                    errors: err.errors,
                });
            }
            return reply.status(400).send({ message: err.message });
        }
    }
}
