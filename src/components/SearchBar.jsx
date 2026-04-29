export default function SearchBar({ search, setSearch, type, setType, year, setYear }) {
    return (
        <div className="search-container">
            <input 
                className="search-input"
                placeholder='Search movies...' 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />
            <select 
                className="filter-select"
                value={type} 
                onChange={(e) => setType(e.target.value)}
            >
                <option value="">All Types</option>
                <option value="movie">Movie</option>
                <option value="series">Series</option>
                <option value="episode">Episode</option>
            </select>
            <input 
                className="filter-input"
                type="number"
                placeholder='Year'
                value={year}
                onChange={(e) => setYear(e.target.value)}
                min="1900"
                max={new Date().getFullYear()}
            />
        </div>
    )
}