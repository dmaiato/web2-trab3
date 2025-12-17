import { Vote } from "../../../domain/entities/vote";
import { IVoteRepository } from "../../../domain/repositories/vote-repository";
import { IPollRepository } from "../../../domain/repositories/poll-repository";

export type CreateVoteInput = {
  userId: string;
  pollId: string;
  optionId: string;
};

export class CreateVoteUseCase {
  constructor(
    private readonly voteRepository: IVoteRepository,
    private readonly pollRepository: IPollRepository
  ) {}

  async execute(input: CreateVoteInput): Promise<Vote> {
    const pollWrapper = await this.pollRepository.findByIdWithOptions(input.pollId);

    if (!pollWrapper) {
      throw new Error("Poll not found");
    }

    if (pollWrapper.poll.status !== "OPEN") {
      throw new Error("Poll is closed");
    }

    if (pollWrapper.poll.startAt > new Date()) {
      throw new Error("Poll has not started yet");
    }

    if (pollWrapper.poll.endAt && pollWrapper.poll.endAt < new Date()) {
      throw new Error("Poll has already ended");
    }

    const hasVoted = await this.voteRepository.hasUserVoted(
      input.userId,
      input.pollId
    );

    if (hasVoted) {
      throw new Error("User has already voted in this poll");
    }

    const optionExists = pollWrapper.options.some((opt) => opt.id === input.optionId);

    if (!optionExists) {
      throw new Error("Option does not belong to this poll");
    }

    if (pollWrapper.poll.expectedVotes) {
      const currentVotes = await this.voteRepository.countByPoll(input.pollId);
      if (currentVotes >= pollWrapper.poll.expectedVotes) {
        throw new Error("Poll has reached maximum number of votes");
      }
    }

    const vote = Vote.create({
      userId: input.userId,
      pollId: input.pollId,
      optionId: input.optionId,
    });

    return await this.voteRepository.create(vote);
  }
}
