const NavBar = ({activePage, setActivePage }) => {
    return (
        <nav className="bottom-nav"> 
        <button 
        className={`nav-item ${activePage === 'home' ? 'active' : ''}`}
        onClick={() => setActivePage('home')}
        >
            <span>Home</span>
        </button>
        <button
        className={`nav-item ${activePage === 'search' ? 'active' : ''}`}
        onClick={() => setActivePage('search')}
        >
            <span>Search</span>
        </button>
        </nav>
    )
}

export default NavBar