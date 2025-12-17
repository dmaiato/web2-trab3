export class GetPollResultsUseCase {
    constructor(pollRepository, voteRepository) {
        this.pollRepository = pollRepository;
        this.voteRepository = voteRepository;
    }
    async execute(pollId, userId) {
        const pollWithOptions = await this.pollRepository.findByIdWithOptions(pollId);
        if (!pollWithOptions) {
            throw new Error("Poll not found");
        }
        const { poll, options } = pollWithOptions;
        if (poll.visibility === "PRIVATE" && poll.creatorId !== userId) {
            throw new Error("Only the poll creator can view results of private polls");
        }
        const totalVotes = await this.voteRepository.countByPoll(pollId);
        const optionsWithVotes = await Promise.all(options.map(async (option) => {
            const votes = await this.voteRepository.countByOption(option.id);
            const percentage = totalVotes > 0 ? (votes / totalVotes) * 100 : 0;
            return {
                id: option.id,
                text: option.text,
                votes,
                percentage: Math.round(percentage * 100) / 100,
            };
        }));
        optionsWithVotes.sort((a, b) => b.votes - a.votes);
        return {
            pollId: poll.id,
            title: poll.title,
            description: poll.description,
            totalVotes,
            status: poll.status,
            options: optionsWithVotes,
        };
    }
}
