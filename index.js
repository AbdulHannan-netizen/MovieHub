

// API = "https://www.omdbapi.com/?apikey=e0b59934&"
const API_KEY = "e0b59934"

const movieForm = document.querySelector("#movie-form");
const movieInput = document.querySelector("#movie-input");
const movieHub = document.querySelector("#movie-hub")

const menuDiv = document.querySelector("#menu-div");
const menu = document.querySelector("#menu")

const defaultData =[
{Title: 'The Avengers', Year: '2012', imdbID: 'tt0848228', Type: 'movie', Poster: 'https://m.media-amazon.com/images/M/MV5BNGE0YTVjNzUtNzJjOS00NGNlLTgxMzctZTY4YTE1Y2Y1ZTU4XkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg'}
, 
{Title: 'Avengers: Endgame', Year: '2019', imdbID: 'tt4154796', Type: 'movie', Poster: 'https://m.media-amazon.com/images/M/MV5BMTc5MDE2ODcwNV5BMl5BanBnXkFtZTgwMzI2NzQ2NzM@._V1_QL75_UX380_CR0,0,380,562_.jpg'}
 ,
{Title: 'Avengers: Infinity War', Year: '2018', imdbID: 'tt4154756', Type: 'movie', Poster: 'https://m.media-amazon.com/images/M/MV5BMjMxNjY2MDU1OV5BMl5BanBnXkFtZTgwNzY1MTUwNTM@._V1_QL75_UX380_CR0,0,380,562_.jpg'}
 ,
{Title: 'Avengers: Age of Ultron', Year: '2015', imdbID: 'tt2395427', Type: 'movie', Poster: 'https://m.media-amazon.com/images/M/MV5BODBhYTg1NGQtNGVmNS00ZTdiLThjYTYtZDFkNzRiNTZmNDZjXkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg'}
 ,
{Title: 'Avengers: Doomsday', Year: '2026', imdbID: 'tt21357150', Type: 'movie', Poster: 'https://m.media-amazon.com/images/M/MV5BZmE1ODE1ZTUtNzc4OS00NmFhLTlkMTYtOGE5OThhNTczOGIyXkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg'}
 ,
{Title: 'The Avengers', Year: '1998', imdbID: 'tt0118661', Type: 'movie', Poster: 'https://m.media-amazon.com/images/M/MV5BZTA4ZmZlZWQtZDRlYS00ZWZhLTk0MzEtYjExMGIzMTBlZDNlXkEyXkFqcGc@._V1_QL75_UX380_CR0,5,380,562_.jpg'}
 ,
{Title: "The Avengers: Earth's Mightiest Heroes", Year: '2010–2012', imdbID: 'tt1626038', Type: 'series', Poster: 'https://m.media-amazon.com/images/M/MV5BN2NmMjhiYzctMWQzMC00NDQ1LWIwMDgtM2UyYWU3OGM1NDYwXkEyXkFqcGc@._V1_QL75_UY562_CR20,0,380,562_.jpg'}
 ,
{Title: 'Ultimate Avengers: The Movie', Year: '2006', imdbID: 'tt0491703', Type: 'movie', Poster: 'https://m.media-amazon.com/images/M/MV5BMTYyMjk0NTMwMl5BMl5BanBnXkFtZTgwNzY0NjAwNzE@._V1_SX300.jpg'}
]


movieForm.addEventListener("submit",(e)=>{
    e.preventDefault();

    let query = movieInput.value.trim();
    if(!query){
        return
    }
    console.log(query);
    searchMovies(query);
})


async function searchMovies(movieName){
    movieHub.innerHTML=`<span class="loader"></span> `
    let response =await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(movieName)}`);
    let data = await response.json();
    console.log(data);
    if(data.Response === "True"){
        displayMovies(data.Search);
    }
    else{
        movieHub.innerHTML=`<p> ${data.Error}  </p>`
    }
    
}


function displayMovies(data){
    movieHub.innerHTML="";
    data.forEach((movie)=>{
        const div = document.createElement("div");
        div.dataset.id = movie.imdbID;
        div.setAttribute("class","movie-card")
    div.innerHTML=`
     <div>
            <div>
                <img src=${movie.Poster} alt="Image not found">
            </div>
            <div class="p-2">
                <p>${movie.Title}</p>
                <p class="text-yellow-300">${movie.Year}</p>
            </div>
        </div>
    `
    movieHub.append(div);
    })
}

movieHub.addEventListener("click",(e)=>{
    e.stopPropagation();

    const movieCard = e.target.closest(".movie-card");
    console.log(movieCard);
    const imdbID = movieCard.dataset.id;
    location.href = `movie-details.html?id=${imdbID}`
})



menuDiv.addEventListener("click",(e)=>{
    e.stopPropagation();
    
    if(e.target.tagName === "A" || e.target.tagName ==="svg")
        menu.classList.toggle("hidden");
})

displayMovies(defaultData);