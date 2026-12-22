const Show = require("../models/Show");

exports.addNewShow = async (req, res) => {
    const newShow = new Show(req.body);
    await newShow.save();
    res.json(newShow);
};

exports.updateShow = async (req, res) => {
    const showId = req.params.id;
    const show = await Show.findById(showId);

    const { title, creator, premiere_year, end_year, seasons, genre, rating } = req.body;

    if (title !== undefined) show.title = title;
    if (creator !== undefined) show.creator = creator;
    if (premiere_year !== undefined) show.premiere_yaer = premiere_yaer;
    if (end_year !== undefined) show.end_year = end_year;
    if (seasons !== undefined) show.seasons = seasons;
    if (genre !== undefined) show.genre = genre;
    if (rating !== undefined) show.rating = rating;

    await show.save();
    res.json(show);
};

exports.deleteShow = async (req, res) => {
    const showId = req.params.id;
    const show = await Show.findById(showId);
    const existingShows = await Show.find() // Add This
    const response = { message: "Show Deleted", deleteShow: show ,
    existingShows: existingShows}  //Add This
    res.json(response);
}

exports.AllTvShow = async (req, res) => {
    res.json(await Show.find({}))
}

exports.getShowByGenre = async (req, res) => {
    const genre = req.query.genre
    const shows = await Show.find({ genre: genre })
    res.json(shows)
    // res.json(await Show.find({ genre: genre }))
}

exports.getShowByMinimumRating = async (req,res) => {
    const minRating = req.query.rating
    const shows = await Show.find({ rating: { $gte: minRating } })
    res.json(shows)
    // res.json(await Show.find ({ rating: { $gte: req.query.rating }}))
}

exports.getShowByMinPremiereYear = async (req, res) => {
    const minYear = req.query.premiere_year
    const show = await Show.find({ premiere_year: { $gte:minYear } })
    res.json(shows)
}

exports.getShowById = async (req, res) => {
    res.json(await Show.findById(req.params.id))
}

exports.getShows= async (req, res) => {
    const { genre, rating, premiere_yaer } = req.query

    const requestQuery = {}
    if (genre !== undefined) requestQuery.genre = genre
    if (rating !== undefined) requestQuery.rating = { $gte: rating }
    if (premiere_yaer !== undefined) requestQuery.premiere_yaer = { $gte: premiere_yaer };

    const shows = await Show.find(requestQuery)
    res.json(shows)
}



// Now that you can s=delete, you also formed your response object
// Can you add 1 more thing to the response object?
// Add the new set of data after deletion

