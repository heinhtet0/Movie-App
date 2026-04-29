import MovieCard from "./MovieCard";

export default function MovieList({movies, onSelect, favorites, toggleFavorite, setSelectedMovie}) {
    if(movies.length === 0){
        return (
            <div className="empty-state">
                <p>No movies found. Try adjusting your search or filters.</p>
            </div>
        );
    }
    return (
        <div className="movie-list">
            {movies.map((movie)=>(
                <MovieCard 
                    key={movie.imdbID} 
                    movie={movie} 
                    onSelect={onSelect}
                    favorites={favorites}
                    toggleFavorite={toggleFavorite}
                />
            ))}
        </div>
    )
}