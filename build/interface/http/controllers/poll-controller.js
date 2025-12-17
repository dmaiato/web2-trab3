import { createPollSchema, extendPollSchema, listPollsSchema } from "../zod-schemas/zod-polls";
export class PollController {
    constructor(createPollUseCase, closePollUseCase, getPollDetailsUseCase, extendPollUseCase, getPollResultsUseCase, listPollsUseCase, generatePollQRCodeUseCase) {
        this.createPollUseCase = createPollUseCase;
        this.closePollUseCase = closePollUseCase;
        this.getPollDetailsUseCase = getPollDetailsUseCase;
        this.extendPollUseCase = extendPollUseCase;
        this.getPollResultsUseCase = getPollResultsUseCase;
        this.listPollsUseCase = listPollsUseCase;
        this.generatePollQRCodeUseCase = generatePollQRCodeUseCase;
    }
    async create(request, reply) {
        try {
            const user = request.user;
            if (!user || !user.sub) {
                return reply.status(401).send({ message: "Unauthorized" });
            }
            const body = createPollSchema.parse(request.body);
            const result = await this.createPollUseCase.execute({
                title: body.title,
                description: body.description,
                visibility: body.visibility,
                status: body.status,
                startAt: body.startAt ? new Date(body.startAt) : undefined,
                endAt: body.endAt ? new Date(body.endAt) : undefined,
                expectedVotes: body.expectedVotes,
                creatorId: user.sub,
                categoryIds: body.categoryIds,
                options: body.options,
            });
            return reply.status(201).send(result);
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
    async close(request, reply) {
        const { pollId } = request.params;
        try {
            await this.closePollUseCase.execute(pollId);
            return reply.status(200).send({ message: "Poll closed successfully" });
        }
        catch (err) {
            return reply.status(400).send({ message: err.message });
        }
    }
    async extend(request, reply) {
        const { pollId } = request.params;
        const body = extendPollSchema.parse(request.body);
        try {
            await this.extendPollUseCase.execute(pollId, body);
            return reply.status(200).send({ message: "Poll closed successfully" });
        }
        catch (err) {
            return reply.status(400).send({ message: err.message });
        }
    }
    async getDetails(request, reply) {
        const { pollId } = request.params;
        try {
            const poll = await this.getPollDetailsUseCase.execute(pollId);
            return reply.status(200).send(poll);
        }
        catch (err) {
            return reply.status(400).send({ message: err.message });
        }
    }
    async getResults(request, reply) {
        try {
            const user = request.user;
            if (!user || !user.sub) {
                return reply.status(401).send({ message: "Unauthorized" });
            }
            const { pollId } = request.params;
            const results = await this.getPollResultsUseCase.execute(pollId, user.sub);
            return reply.status(200).send(results);
        }
        catch (err) {
            if (err.message === "Poll not found") {
                return reply.status(404).send({ message: err.message });
            }
            if (err.message ===
                "Only the poll creator can view results of private polls") {
                return reply.status(403).send({ message: err.message });
            }
            return reply.status(400).send({ message: err.message });
        }
    }
    async list(request, reply) {
        try {
            const query = listPollsSchema.parse(request.query);
            const result = await this.listPollsUseCase.execute({
                category: query.category,
                minVotes: query.minVotes,
                maxVotes: query.maxVotes,
                createdFrom: query.createdFrom,
                createdTo: query.createdTo,
                status: query.status,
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
    async getQRCode(request, reply) {
        try {
            const { pollId } = request.params;
            // Pegar base URL do ambiente ou da requisição
            const protocol = request.protocol;
            const host = request.headers.host;
            const baseUrl = process.env.BASE_URL || `${protocol}://${host}`;
            const qrCodeDataURL = await this.generatePollQRCodeUseCase.execute({
                pollId,
                baseUrl,
            });
            return reply.status(200).send({
                pollId,
                qrCode: qrCodeDataURL,
                format: "data:image/png;base64",
            });
        }
        catch (err) {
            if (err.message === "Poll not found") {
                return reply.status(404).send({ message: err.message });
            }
            return reply.status(500).send({ message: err.message });
        }
    }
}
