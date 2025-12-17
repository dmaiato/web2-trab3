export class ClosePollsUseCase {
    constructor(pollRepository) {
        this.pollRepository = pollRepository;
    }
    async execute(pollId) {
        const poll = await this.pollRepository.findById(pollId);
        if (!poll) {
            throw new Error("Poll not found");
        }
        if (poll.status !== "OPEN") {
            throw new Error("Only open polls can be closed");
        }
        await this.pollRepository.close(pollId);
    }
}
