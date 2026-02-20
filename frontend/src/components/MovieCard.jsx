import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, Film } from 'lucide-react';
import { motion } from 'framer-motion';
import './MovieCard.css';

const MovieCard = ({ movie }) => {
    const [imageError, setImageError] = useState(false);

    return (
        <motion.div
            className="movie-card"
            whileHover={{ y: -10 }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
        >
            <div className="card-img">
                {!imageError ? (
                    <img
                        src={movie.posterUrl}
                        alt={movie.title}
                        onError={() => setImageError(true)}
                    />
                ) : (
                    <div className="poster-placeholder">
                        <Film size={40} />
                        <span>{movie.title}</span>
                    </div>
                )}
                <div className="card-rating">
                    <Star size={16} fill="#ffd700" color="#ffd700" />
                    <span>{movie.averageRating || 'N/A'}</span>
                </div>
            </div>
            <div className="card-info">
                <div>
                    <h3>{movie.title}</h3>
                    <p>{movie.genre.join(', ')} • {movie.releaseYear}</p>
                </div>
                <div style={{ marginTop: '1.5rem' }}>
                    <Link to={`/movies/${movie._id}`} className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                        View Details
                    </Link>
                </div>
            </div>
        </motion.div>
    );
};

export default MovieCard;
