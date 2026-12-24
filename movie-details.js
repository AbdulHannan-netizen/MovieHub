const params = new URLSearchParams(location.search);
const imdbID = params.get("id").trim()
const movieDetail = document.querySelector("#movie-detail");

const API_KEY = "e0b59934"

if(imdbID){
    searchMovie()
}


async function searchMovie(){
    movieDetail.innerHTML=`<span class="loader"></span> `
    let response =await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${imdbID}&plot=full`);
    let data = await response.json();
    console.log(data);
    
    if(data.Response === "True"){
        displayMovie(data);
    }
    else{
        movieDetail.innerHTML=`<p> ${data.Error}  </p>`
    }
}


function displayMovie(data){
    movieDetail.innerHTML = 
    `
     <div>
            <img src=${data.Poster} alt="">
        </div>
        <div>
            <h2>${data.Title}</h2>
            <section>
                <p>${data.Released}</p>
                <p>${data.Rated}</p>
                <p>${data.Runtime}</p>
                <p>${data.Genre}</p>
                <p>IMDB: ${data.imdbRating} / 10 </p>
            </section>
            <div>
                <p>Plot Overview</p>
                <p>${data.Plot}</p>
            </div>
            <div>
                <section>
                    <p>Director</p>
                    <p>${data.Director}</p>
                </section>
                <section>
                    <p>Writer</p>
                    <p>${data.Writer}</p>
                </section>
            </div>
            <div>
                <p>Actors</p>
                <p>${data.Actors}</p>
            </div>
              <div>
                <section>
                    <p>Language</p>
                    <p>${data.Language}</p>
                </section>
                <section>
                    <p>Country</p>
                    <p>${data.Country}</p>
                </section>
            </div>
            <button>
            <a href="https://www.imdb.com/title/${data.imdbID}" target=_blank">View on IMDB</a>
            </button>
        </div>`
}