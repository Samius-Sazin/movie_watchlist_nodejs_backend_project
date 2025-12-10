import express from 'express';
import { addToWatchlist, updateWatchlistItem, deleteFromWatchlistItem } from '../controllers/watchlistController.js';
import { authMiddleware } from '../middlewares/watchlistMiddleware.js';
import { validateRequest } from '../middlewares/validateRequestMiddleware.js';
import { addToWatchlistSchema, updateWatchlistItemSchema } from '../validators/watchlistValidator.js';

const router = express.Router();

router.use(authMiddleware);

/**
 * @swagger
 * /watchlist:
 *   post:
 *     tags:
 *       - Watchlist
 *     summary: Add movie to watchlist
 *     description: Add a movie to the authenticated user's watchlist
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               movieId:
 *                 type: string
 *                 format: uuid
 *               status:
 *                 type: string
 *                 enum: [PLANNED, WATCHING, COMPLETED, DROPPED]
 *               rating:
 *                 type: integer
 *                 minimum: 1
 *                 maximum: 10
 *               notes:
 *                 type: string
 *             required:
 *               - movieId
 *     responses:
 *       201:
 *         description: Movie added to watchlist successfully
 *       400:
 *         description: Movie already in watchlist or invalid input
 *       401:
 *         description: Not authorized, no token provided
 *       404:
 *         description: Movie not found
 *       500:
 *         description: Server error
 */
router.post('/', validateRequest(addToWatchlistSchema), addToWatchlist);

/**
 * @swagger
 * /watchlist/{id}:
 *   put:
 *     tags:
 *       - Watchlist
 *     summary: Update watchlist item
 *     description: Update status, rating, or notes for a watchlist item
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               status:
 *                 type: string
 *                 enum: [PLANNED, WATCHING, COMPLETED, DROPPED]
 *               rating:
 *                 type: integer
 *                 minimum: 1
 *                 maximum: 10
 *               notes:
 *                 type: string
 *     responses:
 *       200:
 *         description: Watchlist item updated successfully
 *       401:
 *         description: Not authorized
 *       404:
 *         description: Watchlist item not found
 *       500:
 *         description: Server error
 */
router.put('/:id', validateRequest(updateWatchlistItemSchema), updateWatchlistItem);

/**
 * @swagger
 * /watchlist/{id}:
 *   delete:
 *     tags:
 *       - Watchlist
 *     summary: Remove movie from watchlist
 *     description: Delete a watchlist item by ID
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Watchlist item deleted successfully
 *       401:
 *         description: Not authorized
 *       404:
 *         description: Watchlist item not found
 *       500:
 *         description: Server error
 */
router.delete('/:id', deleteFromWatchlistItem);

export default router;