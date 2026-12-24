

// API = "https://www.omdbapi.com/?apikey=e0b59934&"
const API_KEY = "e0b59934"

const movieForm = document.querySelector("#movie-form");
const movieInput = document.querySelector("#movie-input");
const movieHub = document.querySelector("#movie-hub")

const menuIcon = document.querySelector("#menu-icon");
const menu = document.querySelector("#menu")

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
            <div>
                <p>${movie.Title}</p>
                <p>${movie.Year}</p>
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



menuIcon.addEventListener("click",(e)=>{
    e.stopPropagation();
    menu.classList.toggle("hidden");
})