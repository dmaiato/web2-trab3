export class Vote {
    constructor(id, userId, pollId, optionId, votedAt) {
        this.id = id;
        this.userId = userId;
        this.pollId = pollId;
        this.optionId = optionId;
        this.votedAt = votedAt;
    }
    static create(data) {
        if (!data.userId || data.userId.trim().length === 0)
            throw new Error("User ID is required");
        if (!data.pollId || data.pollId.trim().length === 0)
            throw new Error("Poll ID is required");
        if (!data.optionId || data.optionId.trim().length === 0)
            throw new Error("Option ID is required");
        return new Vote("", data.userId, data.pollId, data.optionId, new Date());
    }
}
