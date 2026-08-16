const axios = require("axios");


exports.getPopularMovies = async(req,res)=>{

    const response = await axios.get(
        `https://api.themoviedb.org/3/movie/popular`,
        {
            params:{
                api_key:process.env.TMDB_KEY
            }
        }
    );


    res.json(response.data.results);

}