import z from "zod";
import { PollStatus, PollVisibility } from "../../../domain/entities/enums/poll-enums";
export const createPollSchema = z.object({
    title: z.string().min(1).max(255),
    description: z.string().optional(),
    visibility: z.enum([PollVisibility.PUBLIC, PollVisibility.PRIVATE]).default(PollVisibility.PUBLIC),
    status: z.enum([PollStatus.OPEN, PollStatus.CLOSED, PollStatus.DRAFT]).default(PollStatus.OPEN),
    startAt: z.iso.datetime().optional(),
    endAt: z.iso.datetime().optional(),
    expectedVotes: z.number().int().positive().optional(),
    categoryIds: z.array(z.string().uuid()).optional(),
    options: z
        .array(z.object({
        text: z.string().min(1).max(255),
    }))
        .min(2, "Poll must have at least 2 options"),
});
export const extendPollSchema = z.object({
    endAt: z
        .iso.datetime()
        .transform((val) => new Date(val))
        .optional(),
    expectedVotes: z.number().int().positive().optional(),
});
export const listPollsSchema = z.object({
    category: z.string().optional(),
    minVotes: z
        .string()
        .optional()
        .transform((val) => (val ? Number(val) : undefined)),
    maxVotes: z
        .string()
        .optional()
        .transform((val) => (val ? Number(val) : undefined)),
    createdFrom: z
        .iso
        .datetime()
        .optional()
        .transform((val) => (val ? new Date(val) : undefined)),
    createdTo: z
        .iso
        .datetime()
        .optional()
        .transform((val) => (val ? new Date(val) : undefined)),
    status: z.enum(["OPEN", "CLOSED", "DRAFT"]).optional(),
    page: z
        .string()
        .optional()
        .default("1")
        .transform((val) => Number(val)),
    limit: z
        .string()
        .optional()
        .default("10")
        .transform((val) => Number(val)),
});
