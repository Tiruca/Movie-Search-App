 async function getMovie(){
    const movie = document.getElementById("movie").value;
    const movieInfo = document.getElementById("movie-info");

    if(movie===""){
        movieInfo.innerHTML="<h3>PLEASE ENTER A MOVIE NAME </H3>";
        return;
    }

const apiKey = "6f564206";

const url =  `https://www.omdbapi.com/?t=${movie}&apikey=${apiKey}`;

    try{

        const response = await fetch(url);
        const data = await response.json();
if (data.Response === "False") {
            movieInfo.innerHTML = "<h3>Movie not found!</h3>";
            return;
        }

        movieInfo.innerHTML=`

           <img src="${data.Poster}" alt="${data.Title}">

            <h2>${data.Title}</h2>

            <p><strong>⭐ IMDb Rating:</strong> ${data.imdbRating}</p>

            <p><strong>📅 Released:</strong> ${data.Released}</p>

            <p><strong>🎭 Genre:</strong> ${data.Genre}</p>

            <p><strong>🌍 Language:</strong> ${data.Language}</p>

            <p><strong>🎬 Director:</strong> ${data.Director}</p>

            <p><strong>📝 Plot:</strong> ${data.Plot}</p>


        `;

    }

    catch(error){

        movieInfo.innerHTML="<h3>Something went wrong!</h3>";

    }
    }