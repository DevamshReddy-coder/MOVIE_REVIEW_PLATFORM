import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Search, User, LogOut, Film, Menu, X } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState('');
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/movies?search=${searchQuery}`);
            setSearchQuery('');
            setIsMenuOpen(false);
        }
    };
    return (
        <nav className="navbar glass">
            <div className="container nav-content">
                <Link to="/" className="logo">
                    <Film className="logo-icon" size={32} />
                    <span>CINE<span className="accent">CRITIQ</span></span>
                </Link>

                {/* Mobile Menu Toggle */}
                <button className="menu-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                    {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>

                <div className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
                    <Link to="/" className="nav-item" onClick={() => setIsMenuOpen(false)}>Home</Link>
                    <Link to="/movies" className="nav-item" onClick={() => setIsMenuOpen(false)}>Explore</Link>
                    {user?.role === 'admin' && (
                        <Link to="/admin" className="nav-item admin-link" onClick={() => setIsMenuOpen(false)}>Admin</Link>
                    )}
                </div>

                <div className="nav-actions">
                    <form className="search-box glass" onSubmit={handleSearch}>
                        <Search size={18} className="search-icon" />
                        <input
                            type="text"
                            placeholder="Search cinematic gems..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </form>

                    {user ? (
                        <div className="user-menu">
                            <Link to="/profile" className="profile-link">
                                <img src={user.profilePicture} alt={user.username} className="avatar" />
                                <span>{user.username}</span>
                            </Link>
                            <button onClick={logout} className="logout-btn" title="Logout">
                                <LogOut size={20} />
                            </button>
                        </div>
                    ) : (
                        <Link to="/auth" className="btn-primary">Sign In</Link>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
