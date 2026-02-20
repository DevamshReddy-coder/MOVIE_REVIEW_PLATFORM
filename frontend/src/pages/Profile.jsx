import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import MovieCard from '../components/MovieCard';
import { Settings, Bookmark, MessageSquare, History } from 'lucide-react';
import './Profile.css';

const Profile = () => {
    const { user } = useAuth();
    const [activeTab, setActiveTab] = useState('watchlist');
    const [watchlist, setWatchlist] = useState([]);
    const [reviews, setReviews] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUserData = async () => {
            if (!user) return;
            try {
                const { data } = await api.get(`/users/${user.id}`);
                setWatchlist(data.user.watchlist);
                setReviews(data.reviews);
            } catch (error) {
                console.error('Error fetching profile data:', error);
            }
            setLoading(false);
        };
        fetchUserData();
    }, [user]);

    if (!user) return <div className="loading container">Please sign in to view your profile.</div>;
    if (loading) return <div className="loading container">Loading your cinematic profile...</div>;

    return (
        <div className="profile-page container">
            <header className="profile-header">
                <div className="profile-info-main">
                    <img src={user.profilePicture} alt={user.username} className="profile-avatar-large" />
                    <div>
                        <h1>{user.username}</h1>
                        <p className="member-since">Member since {new Date().getFullYear()}</p>
                    </div>
                </div>
                <button className="btn-secondary">
                    <Settings size={20} /> Edit Profile
                </button>
            </header>

            <div className="profile-tabs">
                <button
                    className={activeTab === 'watchlist' ? 'active' : ''}
                    onClick={() => setActiveTab('watchlist')}
                >
                    <Bookmark size={20} /> Watchlist ({watchlist.length})
                </button>
                <button
                    className={activeTab === 'reviews' ? 'active' : ''}
                    onClick={() => setActiveTab('reviews')}
                >
                    <History size={20} /> Review History ({reviews.length})
                </button>
            </div>

            <div className="tab-content">
                {activeTab === 'watchlist' ? (
                    <div className="movie-grid">
                        {watchlist.length > 0 ? (
                            watchlist.map(movie => <MovieCard key={movie._id} movie={movie} />)
                        ) : (
                            <div className="empty-state">
                                <Bookmark size={48} />
                                <p>Your watchlist is empty. Go find some movies!</p>
                            </div>
                        )}
                    </div>
                ) : (
                    <div className="review-history">
                        {reviews.length > 0 ? (
                            reviews.map(review => (
                                <div key={review._id} className="history-card glass">
                                    <img src={review.movie.posterUrl} alt={review.movie.title} />
                                    <div className="history-info">
                                        <h3>{review.movie.title}</h3>
                                        <div className="history-rating">
                                            {[...Array(review.rating)].map((_, i) => (
                                                <Star key={i} size={14} fill="#ffd700" color="#ffd700" />
                                            ))}
                                        </div>
                                        <p>{review.reviewText}</p>
                                        <span className="history-date">Reviewed on {new Date(review.createdAt).toLocaleDateString()}</span>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="empty-state">
                                <MessageSquare size={48} />
                                <p>You haven't written any reviews yet.</p>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

// Helper for Star icon (re-used here locally)
const Star = ({ size, fill, color }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill={fill}
        stroke={color || "currentColor"}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
    >
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
);

export default Profile;
