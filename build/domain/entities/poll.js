import { PollStatus, PollVisibility } from "./enums/poll-enums";
export class Poll {
    constructor(id, title, description, visibility, status, startAt, endAt, expectedVotes, creatorId, createdAt, updatedAt) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.visibility = visibility;
        this.status = status;
        this.startAt = startAt;
        this.endAt = endAt;
        this.expectedVotes = expectedVotes;
        this.creatorId = creatorId;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }
    static create(data) {
        if (!data.title || data.title.trim().length === 0)
            throw new Error("Poll title is required");
        if (!data.endAt && !data.expectedVotes)
            throw new Error("Poll must have a specific end date or expected number of votes.");
        if (data.endAt && data.endAt < new Date())
            throw new Error("Poll end date cannot be before current date");
        if (data.expectedVotes && data.expectedVotes < 1)
            throw new Error("Poll must have at least 1 expected vote");
        return new Poll("", // empty id
        data.title.trim(), data.description?.trim() || null, data.visibility || PollVisibility.PUBLIC, data.status || PollStatus.OPEN, data.startAt || new Date(), data.endAt || null, data.expectedVotes || null, data.creatorId, new Date(), new Date());
    }
}
