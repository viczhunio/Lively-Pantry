const NavBar = ({activePage, setActivePage }) => {
    return (
        <nav className="bottom-nav"> 
        <button 
        className={`nav-item ${activePage === 'home' ? 'active' : ''}`}
        onClick={() => setActivePage('home')}
        >
            🏠
            <span>Home</span>
        </button>

        <button
        className={`nav-item ${activePage === 'explore' ? 'active' : ''}`}
        onClick={() => setActivePage('explore')}
        >
            🍽️
            <span>Explore</span>
        </button>

        <button className={`nav-item ${activePage === 'cookbook' ? 'active' : ''}`}
        onClick={() => setActivePage('cookbook')}
        >
            📖
            <span>Cookbook</span>
        </button>
        </nav>
    )
}

export default NavBar