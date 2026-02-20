import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Play, Info, Star, ChevronRight, TrendingUp, Calendar, Award } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, EffectFade } from 'swiper/modules';
import api from '../services/api';
import MovieCard from '../components/MovieCard';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';
import './Home.css';

const Home = () => {
    const [trending, setTrending] = useState([]);
    const [featured, setFeatured] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchHomeData = async () => {
            try {
                const { data } = await api.get('/movies', { params: { limit: 10, sort: 'rating' } });
                setTrending(data.movies);
                setFeatured(data.movies[0]);
            } catch (error) {
                console.error('Error fetching home data:', error);
            }
            setLoading(false);
        };
        fetchHomeData();
    }, []);

    if (loading) return <div className="loading-screen">Preparing the Red Carpet...</div>;

    return (
        <div className="home-page">
            {/* Hero Section - Advanced Slider */}
            <section className="hero-slider">
                <Swiper
                    modules={[Navigation, Pagination, Autoplay, EffectFade]}
                    effect="fade"
                    fadeEffect={{ crossFade: true }}
                    navigation
                    pagination={{ clickable: true }}
                    autoplay={{ delay: 5000, disableOnInteraction: false }}
                    loop={true}
                    className="main-swiper"
                >
                    {trending.slice(0, 5).map((movie) => (
                        <SwiperSlide key={movie._id}>
                            {({ isActive }) => (
                                <div
                                    className="hero-slide"
                                    style={{
                                        backgroundImage: `linear-gradient(to right, rgba(15, 16, 20, 0.95), rgba(15, 16, 20, 0.4)), url(${movie.posterUrl})`,
                                        backgroundColor: '#0f1014' // Fallback color
                                    }}
                                >
                                    <div className="container slide-content">
                                        {isActive && (
                                            <motion.div
                                                initial={{ opacity: 0, x: -50 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ duration: 0.8, delay: 0.2 }}
                                            >
                                                <span className="badge">Featured Selection</span>
                                                <h1 className="slide-title">{movie.title}</h1>
                                                <div className="slide-meta">
                                                    <span className="rating"><Star size={16} fill="#ffd700" /> {movie.averageRating}</span>
                                                    <span>{movie.genre[0]}</span>
                                                    <span>{movie.releaseYear}</span>
                                                </div>
                                                <p className="slide-synopsis">{movie.synopsis.substring(0, 150)}...</p>
                                                <div className="hero-btns">
                                                    <button className="btn-primary" onClick={() => navigate(`/movies/${movie._id}`)}>
                                                        <Play size={20} fill="white" /> Watch Trailer
                                                    </button>
                                                    <button className="btn-secondary" onClick={() => navigate(`/movies/${movie._id}`)}>
                                                        <Info size={20} /> Details
                                                    </button>
                                                </div>
                                            </motion.div>
                                        )}
                                    </div>
                                </div>
                            )}
                        </SwiperSlide>
                    ))}
                </Swiper>
            </section>

            {/* Stats / Highlights Bar */}
            <section className="highlights container">
                <div className="highlight-item glass">
                    <TrendingUp className="highlight-icon" />
                    <div>
                        <h4>Top Trending</h4>
                        <p>Most discussed this week</p>
                    </div>
                </div>
                <div className="highlight-item glass">
                    <Award className="highlight-icon" />
                    <div>
                        <h4>Award Winners</h4>
                        <p>Critically acclaimed gems</p>
                    </div>
                </div>
                <div className="highlight-item glass">
                    <Calendar className="highlight-icon" />
                    <div>
                        <h4>New Releases</h4>
                        <p>Just added to our library</p>
                    </div>
                </div>
            </section>

            {/* Trending Now Horizontal View */}
            <section className="trending container">
                <div className="section-header">
                    <h2 className="section-title">Trending Now</h2>
                    <button className="view-all">View All <ChevronRight size={18} /></button>
                </div>
                <div className="movie-grid">
                    {trending.map(movie => (
                        <MovieCard key={movie._id} movie={movie} />
                    ))}
                </div>
            </section>

            {/* Advanced Discovery Section */}
            <section className="discover container">
                <div className="discover-card glass">
                    <div className="discover-info">
                        <h2>Personalize Your Cinema Experience</h2>
                        <p>Join our community to write detailed reviews, build your ultimate watchlist, and follow other cinephiles.</p>
                        <button className="btn-primary">Get Started Now</button>
                    </div>
                    <div className="discover-visual">
                        {/* Abstract background or image */}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
