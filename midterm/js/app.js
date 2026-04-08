const API_BASE = 'https://exam-api-nine.vercel.app';

const elements = {
    genreFilter: document.getElementById('genreFilter'),
    moviesGrid: document.getElementById('moviesGrid'),
    emptyMessage: document.getElementById('emptyMessage'),
    movieForm: document.getElementById('movieForm'),
    title: document.getElementById('title'),
    rating: document.getElementById('rating'),
    status: document.getElementById('status'),
    genre: document.getElementById('genre'),
    submitBtn: document.getElementById('submitBtn'),
    cancelBtn: document.getElementById('cancelBtn'),
};

const state = {
    movies: [],
    currentMovieId: null,
};

window.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

async function initializeApp() {
    addEventListeners();
    await Promise.all([loadGenres(), loadMovies()]);
}

function addEventListeners() {
    elements.genreFilter.addEventListener('change', onGenreChange);
    elements.movieForm.addEventListener('submit', onFormSubmit);
    elements.cancelBtn.addEventListener('click', resetForm);
}

async function loadGenres() {
    try {
        const response = await fetch(`${API_BASE}/categories/movies`);
        if (!response.ok) {
            throw new Error('Unable to fetch genres');
        }

        const genres = await response.json();
        populateGenreFilter(genres);
    } catch (error) {
        console.error(error);
        populateGenreFilter([]);
    }
}

function populateGenreFilter(genres) {
    const defaultOption = document.createElement('option');
    defaultOption.value = '';
    defaultOption.textContent = 'All Genres';

    elements.genreFilter.innerHTML = '';
    elements.genreFilter.appendChild(defaultOption);

    genres.forEach((genre) => {
        const option = document.createElement('option');
        option.value = genre;
        option.textContent = genre;
        elements.genreFilter.appendChild(option);
    });
}

async function loadMovies() {
    try {
        const genre = elements.genreFilter.value;
        const url = genre ? `${API_BASE}/movies?genre=${encodeURIComponent(genre)}` : `${API_BASE}/movies`;
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error('Unable to fetch movies');
        }

        const movies = await response.json();
        state.movies = movies;
        renderMovies();
    } catch (error) {
        console.error(error);
        state.movies = [];
        renderMovies();
    }
}

function renderMovies() {
    elements.moviesGrid.innerHTML = '';

    if (!state.movies.length) {
        elements.emptyMessage.style.display = 'block';
        return;
    }

    elements.emptyMessage.style.display = 'none';

    state.movies.forEach((movie) => {
        const card = document.createElement('div');
        card.className = 'movie-card';
        card.dataset.id = movie.id;

        const ratingStars = getStarRating(movie.rating);
        const ratingSection = document.createElement('div');
        ratingSection.className = 'movie-rating';
        ratingSection.innerHTML = `
            <span class="rating-stars">${ratingStars}</span>
            <span class="rating-number">${movie.rating} out of 10</span>
        `;

        const infoSection = document.createElement('div');
        infoSection.className = 'movie-info';
        infoSection.innerHTML = `
            <h3 class="movie-title">${escapeHtml(movie.title)}</h3>
            <span class="movie-genre">Genre: ${escapeHtml(movie.genre)}</span>
            <span class="badge ${movie.status === 'watched' ? 'badge-watched' : 'badge-watchlist'}">${movie.status}</span>
        `;

        const actions = document.createElement('div');
        actions.className = 'movie-actions actions';
        actions.innerHTML = `
            <button type="button" class="edit-btn btn-small" aria-label="Edit ${escapeHtml(movie.title)}">Edit</button>
            <button type="button" class="delete-btn btn-small" aria-label="Remove ${escapeHtml(movie.title)}">Remove</button>
        `;

        const [editButton, deleteButton] = actions.querySelectorAll('button');

        editButton.addEventListener('click', () => populateForm(movie));
        deleteButton.addEventListener('click', () => deleteMovie(movie.id, movie.title));

        card.appendChild(ratingSection);
        card.appendChild(infoSection);
        card.appendChild(actions);
        elements.moviesGrid.appendChild(card);
    });
}

function onGenreChange() {
    loadMovies();
    resetForm();
}

function onFormSubmit(event) {
    event.preventDefault();

    if (!state.currentMovieId) {
        alert('Please select a movie to edit first.');
        return;
    }

    const updatedMovie = {
        title: elements.title.value.trim(),
        rating: Number(elements.rating.value),
        status: elements.status.value,
        genre: elements.genre.value,
    };

    if (!updatedMovie.title) {
        alert('Movie title cannot be empty.');
        return;
    }

    updateMovie(state.currentMovieId, updatedMovie);
}

async function updateMovie(movieId, movieData) {
    try {
        const response = await fetch(`${API_BASE}/movies/${movieId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(movieData),
        });

        if (!response.ok) {
            throw new Error('Unable to update movie');
        }

        await response.json();
        await loadMovies();
        resetForm();
    } catch (error) {
        console.error(error);
        alert('Failed to update the movie. Please try again later.');
    }
}

async function deleteMovie(movieId, movieTitle) {
    const confirmed = window.confirm(`Delete "${movieTitle}" from your collection?`);
    if (!confirmed) {
        return;
    }

    try {
        const response = await fetch(`${API_BASE}/movies/${movieId}`, {
            method: 'DELETE',
        });

        if (!response.ok) {
            throw new Error('Unable to delete movie');
        }

        state.movies = state.movies.filter((movie) => movie.id !== movieId);
        renderMovies();

        if (state.currentMovieId === movieId) {
            resetForm();
        }
    } catch (error) {
        console.error(error);
        alert('Failed to delete the movie. Please try again later.');
    }
}

function populateForm(movie) {
    state.currentMovieId = movie.id;
    elements.title.value = movie.title;
    elements.rating.value = movie.rating;
    elements.status.value = movie.status;
    elements.genre.value = movie.genre;
    elements.cancelBtn.style.display = 'inline-flex';
    elements.submitBtn.textContent = 'Update Movie';
}

function resetForm() {
    state.currentMovieId = null;
    elements.movieForm.reset();
    elements.rating.value = 0;
    elements.cancelBtn.style.display = 'none';
    elements.submitBtn.textContent = 'Update Movie';
}

function getStarRating(rating) {
    const rounded = Math.round(Number(rating));
    const stars = Array.from({ length: 5 }, (_, index) => (index < Math.min(5, Math.max(0, Math.ceil(rounded / 2)))) ? '★' : '☆');
    return stars.join('');
}

function escapeHtml(value) {
    return String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}
