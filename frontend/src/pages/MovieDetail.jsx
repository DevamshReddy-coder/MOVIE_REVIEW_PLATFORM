import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Star, Clock, Calendar, Bookmark, Share2, Play } from 'lucide-react';
import { toast } from 'react-hot-toast';
import './MovieDetail.css';

const MovieDetail = () => {
    const { id } = useParams();
    const { user } = useAuth();
    const [movie, setMovie] = useState(null);
    const [reviews, setReviews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [newReview, setNewReview] = useState({ rating: 5, text: '' });
    const [submitting, setSubmitting] = useState(false);
    const [inWatchlist, setInWatchlist] = useState(false);
    const [showTrailer, setShowTrailer] = useState(false);

    const fetchData = async () => {
        try {
            const { data } = await api.get(`/movies/${id}`);
            setMovie(data.movie);
            setReviews(data.reviews);

            if (user) {
                const watchlistRes = await api.get(`/users/${user.id}/watchlist`);
                setInWatchlist(watchlistRes.data.some(m => m._id === id));
            }
        } catch (error) {
            console.error('Error fetching movie details:', error);
        }
        setLoading(false);
    };

    useEffect(() => {
        fetchData();
    }, [id, user]);

    const handleWatchlist = async () => {
        if (!user) return toast.error('Please login to use watchlist');
        try {
            if (inWatchlist) {
                await api.delete(`/users/${user.id}/watchlist/${id}`);
                setInWatchlist(false);
                toast.success('Removed from watchlist');
            } else {
                await api.post(`/users/${user.id}/watchlist`, { movieId: id });
                setInWatchlist(true);
                toast.success('Added to watchlist');
            }
        } catch (error) {
            toast.error('Watchlist error');
            console.error('Watchlist error:', error);
        }
    };

    const handleReviewSubmit = async (e) => {
        e.preventDefault();
        if (!user) return toast.error('Please login to review');
        setSubmitting(true);
        try {
            await api.post(`/movies/${id}/reviews`, {
                rating: newReview.rating,
                reviewText: newReview.text
            });
            setNewReview({ rating: 5, text: '' });
            fetchData(); // Refresh reviews
            toast.success('Review posted successfully!');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to submit review');
        }
        setSubmitting(false);
    };

    if (loading) return <div className="loading container">Loading details...</div>;
    if (!movie) return <div className="loading container">Movie not found.</div>;

    return (
        <div className="movie-detail-page">
            <div className="detail-hero" style={{ backgroundImage: `linear-gradient(to bottom, rgba(15, 16, 20, 0.4), var(--bg-dark)), url(${movie.posterUrl})` }}>
                <div className="container hero-inner">
                    <img src={movie.posterUrl} alt={movie.title} className="detail-poster" />
                    <div className="detail-info">
                        <h1>{movie.title}</h1>
                        <div className="meta-info">
                            <span className="rating-pill">
                                <Star size={16} fill="#ffd700" color="#ffd700" />
                                {movie.averageRating}
                            </span>
                            <span><Calendar size={16} /> {movie.releaseYear}</span>
                            <span>{movie.genre.join(', ')}</span>
                        </div>
                        <p className="synopsis">{movie.synopsis}</p>
                        <div className="cast">
                            <strong>Cast:</strong> {movie.cast.join(', ')}
                        </div>
                        <div className="director">
                            <strong>Director:</strong> {movie.director}
                        </div>
                        <div className="movie-header-actions">
                            <button className="btn-primary" onClick={() => setShowTrailer(true)}>
                                <Play size={20} fill="white" /> Watch Trailer
                            </button>
                            <button
                                className={`btn-secondary ${inWatchlist ? 'active' : ''}`}
                                onClick={handleWatchlist}
                            >
                                <Bookmark size={20} fill={inWatchlist ? "white" : "none"} />
                                {inWatchlist ? 'In Watchlist' : 'Add to Watchlist'}
                            </button>
                            <button className="btn-secondary">
                                <Share2 size={20} /> Share
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Trailer Modal */}
            {showTrailer && (
                <div className="modal-overlay" onClick={() => setShowTrailer(false)}>
                    <div className="modal-content" onClick={e => e.stopPropagation()}>
                        <iframe
                            width="100%"
                            height="500px"
                            src={`https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1`}
                            title="Trailer"
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        ></iframe>
                        <button className="close-modal" onClick={() => setShowTrailer(false)}>&times;</button>
                    </div>
                </div>
            )}

            {/* Rest of detail page ... */}

            <section className="reviews-section container">
                <h2>User Reviews ({reviews.length})</h2>

                {user ? (
                    <form className="review-form glass" onSubmit={handleReviewSubmit}>
                        <h3>Write a Review</h3>
                        <div className="rating-input">
                            <span>Rating: </span>
                            {[1, 2, 3, 4, 5].map(num => (
                                <Star
                                    key={num}
                                    size={24}
                                    className={`star-icon ${num <= newReview.rating ? 'active' : ''}`}
                                    onClick={() => setNewReview({ ...newReview, rating: num })}
                                    fill={num <= newReview.rating ? '#ffd700' : 'none'}
                                />
                            ))}
                        </div>
                        <textarea
                            placeholder="Share your thoughts about this movie..."
                            required
                            value={newReview.text}
                            onChange={(e) => setNewReview({ ...newReview, text: e.target.value })}
                        ></textarea>
                        <button type="submit" className="btn-primary" disabled={submitting}>
                            {submitting ? 'Posting...' : 'Post Review'}
                        </button>
                    </form>
                ) : (
                    <div className="login-prompt glass">
                        <Link to="/auth">Sign in</Link> to leave a review.
                    </div>
                )}

                <div className="reviews-list">
                    {reviews.length > 0 ? (
                        reviews.map(review => (
                            <div key={review._id} className="review-card glass">
                                <div className="review-user">
                                    <img src={review.user.profilePicture} alt={review.user.username} />
                                    <div>
                                        <h4>{review.user.username}</h4>
                                        <div className="user-rating">
                                            {[...Array(review.rating)].map((_, i) => (
                                                <Star key={i} size={14} fill="#ffd700" color="#ffd700" />
                                            ))}
                                        </div>
                                    </div>
                                    <span className="review-date">{new Date(review.createdAt).toLocaleDateString()}</span>
                                </div>
                                <p className="review-text">{review.reviewText}</p>
                            </div>
                        ))
                    ) : (
                        <p className="no-reviews">No reviews yet. Be the first to share your thoughts!</p>
                    )}
                </div>
            </section>
        </div>
    );
};

export default MovieDetail;
