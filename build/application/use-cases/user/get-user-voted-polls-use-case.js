export class GetUserVotedPollsUseCase {
    constructor(voteRepository) {
        this.voteRepository = voteRepository;
    }
    async execute(input) {
        if (input.page < 1) {
            throw new Error("Page must be greater than 0");
        }
        if (input.limit < 1 || input.limit > 100) {
            throw new Error("Limit must be between 1 and 100");
        }
        const votesWithDetails = await this.voteRepository.findUserVotesWithDetails(input.userId, input.page, input.limit);
        const total = await this.voteRepository.countByUser(input.userId);
        return {
            votes: votesWithDetails,
            pagination: {
                page: input.page,
                limit: input.limit,
                total,
            },
        };
    }
}
