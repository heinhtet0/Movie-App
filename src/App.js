import { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar';
import MovieList from './components/MovieList';
import MovieModal from './components/MovieModal';
import MovieCard from './components/MovieCard';
import LoadingSpinner from './components/LoadingSpinner';
import Pagination from './components/Pagination';
import Navbar from './components/Navbar';

function App() {
  const [search, setSearch] = useState('Marvel');
  const [activeTab, setActiveTab] = useState('home');
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const [type, setType] = useState('');
  const [year, setYear] = useState('');

  const fetchMovies = async (page = 1) => {
    if (!search) return;
    setIsLoading(true);

    let url = `https://www.omdbapi.com/?apikey=36318234&s=${search}&page=${page}`;
    if (type) url += `&type=${type}`;
    if (year) url += `&y=${year}`;

    const res = await fetch(url);
    const data = await res.json();

    if (data.Search) {
      setMovies(data.Search);
      setTotalResults(parseInt(data.totalResults, 10));
      setCurrentPage(page);
    } else {
      setMovies([]);
      setTotalResults(0);
    }
    setIsLoading(false);
  }

  // Debounced Search Effect
  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      if (search) {
        fetchMovies(1);
      } else {
        setMovies([]);
        setTotalResults(0);
      }
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [search, type, year]);

  // Load
  useEffect(() => {
    const saved = localStorage.getItem('favorites');
    if (saved) {
      setFavorites(JSON.parse(saved));
    }
  }, []);

  // Save
  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites))
  }, [favorites]);

  const toggleFavorite = (movie) => {
    const exists = favorites.find((m) => m.imdbID === movie.imdbID);

    if (exists) {
      setFavorites(favorites.filter((m) => m.imdbID !== movie.imdbID));
    } else {
      setFavorites([...favorites, movie]);
    }
  };

  const handleHomeClick = () => {
    setActiveTab('home');
    setSearch('Marvel');
    setType('');
    setYear('');
  };

  return (
    <div className='app'>
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onHomeClick={handleHomeClick} 
      />

      {activeTab === 'home' ? (
        <div className="tab-content">
          <SearchBar
            search={search}
            setSearch={setSearch}
            type={type}
            setType={setType}
            year={year}
            setYear={setYear}
          />

          {isLoading ? (
            <LoadingSpinner />
          ) : !search ? (
            <div className="empty-state">
              <p>🍿 Start typing to search for movies, series, or episodes!</p>
            </div>
          ) : (
            <>
              <MovieList
                movies={movies}
                onSelect={setSelectedMovie}
                favorites={favorites}
                toggleFavorite={toggleFavorite}
              />
              {movies.length > 0 && (
                <Pagination
                  currentPage={currentPage}
                  totalPages={Math.ceil(totalResults / 10)}
                  onPageChange={(page) => fetchMovies(page)}
                />
              )}
            </>
          )}
        </div>
      ) : (
        <div className="tab-content">
          <div className="favorites-header">
            <h2>❤️ Favorites</h2>
            {favorites.length > 0 && (
              <button className="clear-btn" onClick={() => setFavorites([])}>
                Clear All
              </button>
            )}
          </div>

          <MovieList
            movies={favorites}
            onSelect={setSelectedMovie}
            favorites={favorites}
            toggleFavorite={toggleFavorite}
          />
        </div>
      )}

      <MovieModal
        movie={selectedMovie}
        onClose={() => setSelectedMovie(null)}
      />
    </div>
  );
}

export default App;
