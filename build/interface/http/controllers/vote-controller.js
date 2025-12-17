import { z } from "zod";
const createVoteSchema = z.object({
    optionId: z.string().uuid(),
});
export class VoteController {
    constructor(createVoteUseCase) {
        this.createVoteUseCase = createVoteUseCase;
    }
    async vote(request, reply) {
        try {
            const user = request.user;
            if (!user || !user.sub) {
                return reply.status(401).send({ message: "Unauthorized" });
            }
            const { pollId } = request.params;
            const body = createVoteSchema.parse(request.body);
            const vote = await this.createVoteUseCase.execute({
                userId: user.sub,
                pollId,
                optionId: body.optionId,
            });
            return reply.status(201).send({
                id: vote.id,
                pollId: vote.pollId,
                optionId: vote.optionId,
                votedAt: vote.votedAt,
            });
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
