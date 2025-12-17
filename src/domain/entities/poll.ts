import { PollStatus, PollVisibility } from "./enums/poll-enums";

export class Poll {
  constructor(
    public readonly id: string,
    public readonly title: string,
    public readonly description: string | null,
    public readonly visibility: PollVisibility,
    public readonly status: PollStatus,
    public readonly startAt: Date,
    public readonly endAt: Date | null,
    public readonly expectedVotes: number | null,
    public readonly creatorId: string,
    public readonly createdAt: Date,
    public readonly updatedAt: Date
  ) {}

  static create(data: {
    title: string;
    description?: string;
    imageData?: Buffer;
    imageType?: string;
    visibility?: PollVisibility;
    status?: PollStatus;
    startAt?: Date;
    endAt?: Date;
    expectedVotes?: number;
    creatorId: string;
  }): Poll {

    if (!data.title || data.title.trim().length === 0) throw new Error("Poll title is required");    

    if (!data.endAt && !data.expectedVotes) throw new Error("Poll must have a specific end date or expected number of votes.");

    if (data.endAt && data.endAt < new Date()) throw new Error("Poll end date cannot be before current date");

    if (data.expectedVotes && data.expectedVotes < 1) throw new Error("Poll must have at least 1 expected vote");

    return new Poll(
      "", // empty id
      data.title.trim(),
      data.description?.trim() || null,
      data.visibility || PollVisibility.PUBLIC,
      data.status || PollStatus.OPEN,
      data.startAt || new Date(),
      data.endAt || null,
      data.expectedVotes || null,
      data.creatorId,
      new Date(),
      new Date()
    );
  }
}
