export class GetPollDetailsUseCase {
    constructor(pollRepository) {
        this.pollRepository = pollRepository;
    }
    async execute(pollId) {
        const pollWithOptions = await this.pollRepository.findByIdWithOptions(pollId);
        if (!pollWithOptions) {
            throw new Error("Poll not found");
        }
        return {
            poll: pollWithOptions.poll,
            options: pollWithOptions.options,
        };
    }
}
