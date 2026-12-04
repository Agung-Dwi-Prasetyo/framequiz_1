// Menampilkan koleksi film beserta poster lokal dan informasi produksinya.
const movieList = document.getElementById("movie-list");
const movieSearch = document.getElementById("movie-search");
const libraryCount = document.getElementById("library-count");

const moviePosters = {
    "The Devil Wears Prada": "assets/posters/the-devil-wears-prada.jpg",
    "Mean Girls": "assets/posters/mean-girls.jpg",
    "Legally Blonde": "assets/posters/legally-blonde.jpg",
    "Dead Poets Society": "assets/posters/dead-poets-society.jpg",
    "Merah Putih: One for All": "assets/posters/merah-putih-one-for-all.jpg",
    "Sore": "assets/posters/sore.jpg",
    "Dilan": "assets/posters/dilan.jpg",
    "Jatuh Cinta Seperti di Film-Film": "assets/posters/jatuh-cinta-seperti-di-film-film.jpg",
    "Laut Bercerita": "assets/posters/laut-bercerita.jpg",
    "Ada Apa dengan Cinta?": "assets/posters/ada-apa-dengan-cinta.jpg"
};

function showMovies(keyword) {
    movieList.textContent = "";
    let totalShown = 0;
    const searchText = keyword.toLowerCase();

    for (let i = 0; i < questions.length; i++) {
        const film = questions[i];
        const movieTitle = film.answer;
        const displayTitle = film.displayTitle || movieTitle;
        if (movieTitle.toLowerCase().includes(searchText) || displayTitle.toLowerCase().includes(searchText)) {
            const movieCard = document.createElement("article");
            movieCard.className = "movie-card";

            const posterFrame = document.createElement("div");
            posterFrame.className = "movie-poster-frame";
            const poster = document.createElement("img");
            poster.className = "movie-poster";
            poster.src = moviePosters[movieTitle];
            poster.alt = "Poster film " + movieTitle;
            poster.loading = "lazy";
            poster.onerror = function () {
                poster.alt = "Poster tidak dapat dimuat: " + movieTitle;
                posterFrame.classList.add("poster-missing");
            };
            posterFrame.appendChild(poster);

            const details = document.createElement("div");
            details.className = "movie-details";
            const number = document.createElement("span");
            number.className = "movie-number";
            number.textContent = "FILM / " + String(i + 1).padStart(2, "0");
            const title = document.createElement("h2");
            title.textContent = displayTitle;
            const metadata = document.createElement("p");
            metadata.className = "movie-meta";
            metadata.textContent = film.year + " · " + film.country;
            const director = document.createElement("p");
            director.className = "movie-director";
            director.textContent = "Sutradara: " + film.director;
            const category = document.createElement("p");
            category.className = "movie-category";
            category.textContent = film.genre.toUpperCase();
            const description = document.createElement("p");
            description.className = "movie-description";
            description.textContent = film.description;

            details.appendChild(number);
            details.appendChild(title);
            details.appendChild(metadata);
            details.appendChild(director);
            details.appendChild(category);
            details.appendChild(description);
            movieCard.appendChild(posterFrame);
            movieCard.appendChild(details);
            movieList.appendChild(movieCard);
            totalShown = totalShown + 1;
        }
    }
    libraryCount.textContent = totalShown + " dari " + questions.length + " film";
}

movieSearch.addEventListener("input", function () {
    showMovies(movieSearch.value);
});
showMovies("");
