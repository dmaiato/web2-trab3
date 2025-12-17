export class GetUserCreatedPollsUseCase {
    constructor(pollRepository) {
        this.pollRepository = pollRepository;
    }
    async execute(input) {
        if (input.page < 1) {
            throw new Error("Page must be greater than 0");
        }
        if (input.limit < 1 || input.limit > 100) {
            throw new Error("Limit must be between 1 and 100");
        }
        const polls = await this.pollRepository.findByCreatorId(input.userId, input.page, input.limit);
        const total = await this.pollRepository.countByCreatorId(input.userId);
        return {
            polls: polls.map((poll) => ({
                id: poll.id,
                title: poll.title,
                description: poll.description,
                visibility: poll.visibility,
                status: poll.status,
                startAt: poll.startAt,
                endAt: poll.endAt,
                expectedVotes: poll.expectedVotes,
                createdAt: poll.createdAt,
            })),
            pagination: {
                page: input.page,
                limit: input.limit,
                total,
            },
        };
    }
}
