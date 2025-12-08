import { z } from 'zod';

const addToWatchlistSchema = z.object({
    movieId: z.string().uuid(),
    status: z.enum(['PLANNED', 'WATCHING', 'COMPLETED', 'ON_HOLD', 'DROPPED'], {
        error: () => ({
            message: "Content status must be one of: PLANNED, WATCHING, COMPLETED, ON_HOLD, DROPPED",
        })
    }).optional(),
    // coerce = to convert string to number if needed, 10 or "10" -> 10
    rating: z.coerce
        .number()
        .int("Rating must be an integer")
        .min(0, "Rating must be at least 0")
        .max(10, "Rating must be at most 10")
        .optional(),
    notes: z.string()
        .max(1000, "Notes must be at most 1000 characters")
        .optional(),
});

const updateWatchlistItemSchema = z.object({
    status: z.enum(['PLANNED', 'WATCHING', 'COMPLETED', 'ON_HOLD', 'DROPPED'], {
        error: () => ({
            message: "Content status must be one of: PLANNED, WATCHING, COMPLETED, ON_HOLD, DROPPED",
        })
    }).optional(),
    rating: z.coerce
        .number()
        .int("Rating must be an integer")
        .min(0, "Rating must be at least 0")
        .max(10, "Rating must be at most 10")
        .optional(),
    notes: z.string()
        .max(1000, "Notes must be at most 1000 characters")
        .optional(),
});

export {
    addToWatchlistSchema,
    updateWatchlistItemSchema,
}