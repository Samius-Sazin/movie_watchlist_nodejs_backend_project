import express from 'express'

const router = express.Router();

router.get("/movie-count", (req, res) => {
    res.json({ totalMovies: 10 });
});

export default router