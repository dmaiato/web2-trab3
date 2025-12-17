export class PollOption {
    constructor(id, text, position, pollId, createdAt) {
        this.id = id;
        this.text = text;
        this.position = position;
        this.pollId = pollId;
        this.createdAt = createdAt;
    }
    static create(data) {
        if (!data.text || data.text.trim().length === 0)
            throw new Error("Option text is required");
        if (data.text.length > 255)
            throw new Error("Option text must be less than 255 characters");
        return new PollOption("", data.text.trim(), data.position, data.pollId || "", new Date());
    }
}
