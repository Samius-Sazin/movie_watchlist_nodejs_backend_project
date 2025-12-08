import { prisma } from "../config/db.js";

const addToWatchlist = async (req, res) => {
    const { id: userId } = req.user;
    const { movieId, status, rating, notes } = req.body;

    // varify movie exists in DB
    const movie = await prisma.movie.findUnique({
        where: {
            id: movieId,
        },
    });

    if (!movie) {
        return res.status(404).json({ message: "Movie not found" });
    }

    // Check if movie is already in watchlist
    const existingInWatchlist = await prisma.watchlistItem.findUnique({
        where: {
            userId_movieId: {
                userId: userId,
                movieId: movieId,
            }
        }
    });

    if (existingInWatchlist) {
        return res.status(400).json({ message: "Movie alreaddy exists in watchlist" });
    }

    const watchlistItem = await prisma.watchlistItem.create({
        data: {
            userId,
            movieId,
            status: status || 'PLANNED',
            rating,
            notes,
        }
    });

    res.status(201).json({
        status: "success",
        data: {
            watchlistItem: watchlistItem,
        }
    })
}

const updateWatchlistItem = async (req, res) => {
    const { id } = req.params;
    const { status, rating, notes } = req.body;

    const watchlistItem = await prisma.watchlistItem.findUnique({
        where: {
            id: id,
        }
    });

    if (!watchlistItem) {
        return res.status(404).json({ message: "Movie not found in watchlist" });
    }

    if (watchlistItem.userId !== req.user.id) {
        return res.status(403).json({ message: "Not allowed to update watchlist item" });
    }

    const newData = {};

    if (status !== undefined) newData.status = status.toUpperCase();
    if (rating !== undefined) newData.rating = rating;
    if (notes !== undefined) newData.notes = notes;

    const updatedWatchlistItem = await prisma.watchlistItem.update({
        where: {
            id: id,
        },
        data: newData,
    })

    res.status(200).json({
        status: "success",
        data: {
            watchlistItem: updatedWatchlistItem,
        }
    });
}

const deleteFromWatchlistItem = async (req, res) => {
    const { id } = req.params;

    const watchlistItem = await prisma.watchlistItem.findUnique({
        where: {
            id: id,
        }
    })

    if (!watchlistItem) {
        res.status(404).json({ message: "Movie not found in watchlist" });
    }

    if (watchlistItem.userId !== req.user.id) {
        res.status(403).json({ message: "Not allowed to delete watchlist item" });
    }

    await prisma.watchlistItem.delete({
        where: {
            id: id,
        }
    });

    res.status(200).json({
        status: "success",
        message: "Movie deleted successfully from watchlist",
    });
}

export {
    addToWatchlist,
    deleteFromWatchlistItem,
    updateWatchlistItem,
}