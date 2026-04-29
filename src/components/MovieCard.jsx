export default function MovieCard({ movie, onSelect, favorites, toggleFavorite }) {
    const isFav = favorites.some((m) => m.imdbID === movie.imdbID);

    return (
    <div className="movie-card">

        <div className="fav-btn" onClick={() => toggleFavorite(movie)}>
            {isFav ? "❤️" : "🤍"}
        </div>

        <div onClick={() => onSelect(movie)}>
        <img
            src={
            movie.Poster !== "N/A"
                ? movie.Poster
                : "https://via.placeholder.com/300x450?text=No+Image"
            }
        alt={movie.Title}
        />
        <div className="movie-info">
            <h3>{movie.Title}</h3>
            <p>{movie.Year}</p>
        </div>
        </div>

    </div>
    );
}