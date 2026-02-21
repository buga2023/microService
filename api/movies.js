module.exports = (app, repository) => {
    app.get('/movies/premieres', async (req, res, next) => {
        const movies = await repository.getMoviesPremieres();
        if (!movies || !movies.length) return res.sendStatus(404);

        res.json(movies)
    })

    app.get('/movies/:id', async (req, res, next) => {
        try {
            const movie = await repository.getMovieById(req.params.id);
            if (!movie) return res.sendStatus(404);
    
            res.json(movie);
        } catch (err) {
            next(err);
        }
    });

    app.get('/movies', async (req, res, next) => {
        const movies = await repository.getAllMovies();
        if (!movies || !movies.length) return res.sendStatus(404);

        res.json(movies);
    })

}