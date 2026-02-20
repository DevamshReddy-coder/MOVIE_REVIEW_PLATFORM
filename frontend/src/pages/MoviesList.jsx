import { useState, useEffect } from 'react';
import api from '../services/api';
import MovieCard from '../components/MovieCard';
import { MovieSkeleton } from '../components/Skeleton';
import { Search, Filter, ChevronLeft, ChevronRight } from 'lucide-react';
import './MoviesList.css';

const MoviesList = () => {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [params, setParams] = useState({
        search: '',
        genre: '',
        sort: 'newest',
        page: 1
    });
    const [totalPages, setTotalPages] = useState(1);

    const genres = ['Action', 'Comedy', 'Drama', 'Horror', 'Sci-Fi', 'Thriller', 'Animation'];

    const fetchMovies = async () => {
        setLoading(true);
        try {
            const { data } = await api.get('/movies', { params });
            setMovies(data.movies);
            setTotalPages(data.totalPages);
        } catch (error) {
            console.error('Error fetching movies:', error);
        }
        setLoading(false);
    };

    useEffect(() => {
        fetchMovies();
    }, [params]);

    const handleSearch = (e) => {
        setParams({ ...params, search: e.target.value, page: 1 });
    };

    return (
        <div className="movies-list-page container">
            <div className="list-header">
                <h2 className="section-title">Explore Movies</h2>
                <div className="filters">
                    <div className="search-box">
                        <Search size={20} />
                        <input
                            type="text"
                            placeholder="Search by title..."
                            value={params.search}
                            onChange={handleSearch}
                        />
                    </div>
                    <select
                        value={params.genre}
                        onChange={(e) => setParams({ ...params, genre: e.target.value, page: 1 })}
                    >
                        <option value="">All Genres</option>
                        {genres.map(g => <option key={g} value={g}>{g}</option>)}
                    </select>
                    <select
                        value={params.sort}
                        onChange={(e) => setParams({ ...params, sort: e.target.value, page: 1 })}
                    >
                        <option value="newest">Newest First</option>
                        <option value="rating">Top Rated</option>
                    </select>
                </div>
            </div>

            <div className="movies-grid-container">
                {loading ? (
                    <div className="movie-grid">
                        {[...Array(8)].map((_, i) => <MovieSkeleton key={i} />)}
                    </div>
                ) : movies.length > 0 ? (
                    <>
                        <div className="movie-grid">
                            {movies.map(movie => (
                                <MovieCard key={movie._id} movie={movie} />
                            ))}
                        </div>

                        <div className="pagination">
                            <button
                                onClick={() => setParams(prev => ({ ...prev, page: prev.page - 1 }))}
                                disabled={params.page === 1}
                                className="page-btn"
                            >
                                <ChevronLeft size={20} />
                            </button>
                            <span className="page-info">Page {params.page} of {totalPages}</span>
                            <button
                                onClick={() => setParams(prev => ({ ...prev, page: prev.page + 1 }))}
                                disabled={params.page === totalPages}
                                className="page-btn"
                            >
                                <ChevronRight size={20} />
                            </button>
                        </div>
                    </>
                ) : (
                    <div className="no-results">
                        <h3>No movies found</h3>
                        <p>Try adjusting your search or filters</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default MoviesList;
