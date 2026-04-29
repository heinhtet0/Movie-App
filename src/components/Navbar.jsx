export default function Navbar({ activeTab, setActiveTab, onHomeClick }) {
  return (
    <nav className="navbar">
      <div className="nav-brand" onClick={onHomeClick}>
        <h1>🎬 Movie App</h1>
      </div>
      <div className="nav-links">
        <button 
          className={`nav-btn ${activeTab === 'home' ? 'active' : ''}`}
          onClick={() => setActiveTab('home')}
        >
          Home
        </button>
        <button 
          className={`nav-btn ${activeTab === 'favorites' ? 'active' : ''}`}
          onClick={() => setActiveTab('favorites')}
        >
          Favorites
        </button>
      </div>
    </nav>
  );
}
