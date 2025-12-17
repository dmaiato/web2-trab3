import { ListPollsFilters } from "../../application/use-cases/poll/list-polls-use-case";
import { PollStatus } from "../entities/enums/poll-enums";
import { Poll } from "../entities/poll";
import { PollOption } from "../entities/poll-option";

export interface CreatePollData {
  poll: Poll;
  options: PollOption[];
  categoryIds: string[];
}

export type ExtendPollInput = { endAt?: Date; expectedVotes?: number };

export interface IPollRepository {
  create(data: CreatePollData): Promise<Poll>;

  findById(id: string): Promise<Poll | null>;

  findByIdWithOptions(
    id: string
  ): Promise<{ poll: Poll; options: PollOption[] } | null>;

  findByCreatorId(
    creatorId: string,
    page: number,
    limit: number
  ): Promise<Poll[]>;

  close(pollId: string): Promise<void>;

  extendEndDate(pollId: string, input: ExtendPollInput): Promise<void>;

  countByCreatorId(creatorId: string): Promise<number>;

  findManyWithFilters(filters: ListPollsFilters): Promise<{
    polls: Array<Poll>;
    pagination: {
      page: number;
      limit: number;
      total: number;
    };
  }>;
}
