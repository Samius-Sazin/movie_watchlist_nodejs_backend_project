import express from 'express';
import { addToWatchlist, updateWatchlistItem, deleteFromWatchlistItem } from '../controllers/watchlistController.js';
import { authMiddleware } from '../middlewares/watchlistMiddleware.js';
import { validateRequest } from '../middlewares/validateRequestMiddleware.js';
import { addToWatchlistSchema, updateWatchlistItemSchema } from '../validators/watchlistValidator.js';

const router = express.Router();

router.use(authMiddleware);

router.post('/', validateRequest(addToWatchlistSchema), addToWatchlist);
router.put('/:id', validateRequest(updateWatchlistItemSchema), updateWatchlistItem);
router.delete('/:id', deleteFromWatchlistItem);

export default router;