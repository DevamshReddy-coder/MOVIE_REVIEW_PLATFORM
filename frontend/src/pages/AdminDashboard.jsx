import { useState, useEffect } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Plus, Edit, Trash2, Film, Users, Star } from 'lucide-react';
import './AdminDashboard.css';

const AdminDashboard = () => {
    const { user } = useAuth();
    const [movies, setMovies] = useState([]);
    const [stats, setStats] = useState({ totalMovies: 0, totalReviews: 0 });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAdminData = async () => {
            try {
                const moviesRes = await api.get('/movies', { params: { limit: 100 } });
                setMovies(moviesRes.data.movies);
                setStats({
                    totalMovies: moviesRes.data.totalMovies,
                    totalReviews: moviesRes.data.movies.reduce((acc, m) => acc + (m.totalReviews || 0), 0)
                });
            } catch (error) {
                console.error('Admin fetch error:', error);
            }
            setLoading(false);
        };
        fetchAdminData();
    }, []);

    if (user?.role !== 'admin') return <div className="no-access container">Access Denied. Admin privileges required.</div>;

    return (
        <div className="admin-dashboard container">
            <header className="admin-header">
                <div>
                    <h1>Console Control</h1>
                    <p>Manage your cinematic universe</p>
                </div>
                <button className="btn-primary">
                    <Plus size={20} /> Add New Movie
                </button>
            </header>

            <div className="stats-grid">
                <div className="stat-card glass">
                    <Film className="stat-icon" />
                    <div>
                        <h3>{stats.totalMovies}</h3>
                        <p>Total Movies</p>
                    </div>
                </div>
                <div className="stat-card glass">
                    <Users className="stat-icon" />
                    <div>
                        <h3>42</h3> {/* Mock user count */}
                        <p>Total Users</p>
                    </div>
                </div>
                <div className="stat-card glass">
                    <Star className="stat-icon" />
                    <div>
                        <h3>{stats.totalReviews}</h3>
                        <p>Total Reviews</p>
                    </div>
                </div>
            </div>

            <section className="admin-section glass">
                <div className="section-head">
                    <h2>Recent Movies</h2>
                </div>
                <div className="table-container">
                    <table className="admin-table">
                        <thead>
                            <tr>
                                <th>Movie</th>
                                <th>Genre</th>
                                <th>Rating</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {movies.map(movie => (
                                <tr key={movie._id}>
                                    <td>
                                        <div className="table-movie">
                                            <img src={movie.posterUrl} alt="" />
                                            <span>{movie.title}</span>
                                        </div>
                                    </td>
                                    <td>{movie.genre.join(', ')}</td>
                                    <td><Star size={14} fill="gold" /> {movie.averageRating}</td>
                                    <td>
                                        <div className="table-actions">
                                            <button className="edit-btn"><Edit size={16} /></button>
                                            <button className="delete-btn"><Trash2 size={16} /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>
        </div>
    );
};

export default AdminDashboard;
