const mongoose = require('mongoose');
const Movie = require('./models/Movie');
const dotenv = require('dotenv');

dotenv.config();

const movies = [
    {
        title: "Interstellar",
        genre: ["Sci-Fi", "Drama", "Adventure"],
        releaseYear: 2014,
        director: "Christopher Nolan",
        cast: ["Matthew McConaughey", "Anne Hathaway", "Jessica Chastain"],
        synopsis: "In the near future, Earth is becoming uninhabitable. A team of astronauts travels through a wormhole in search of a new home for humanity, exploring time dilation and extraterrestrial worlds.",
        posterUrl: "https://m.media-amazon.com/images/M/MV5BZjdkOTU3MDktN2IxOS00OGEyLWFmMjktY2FiMmZkNWIyODZiXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_SX300.jpg",
        averageRating: 4.9
    },
    {
        title: "The Dark Knight",
        genre: ["Action", "Crime", "Drama"],
        releaseYear: 2008,
        director: "Christopher Nolan",
        cast: ["Christian Bale", "Heath Ledger", "Aaron Eckhart"],
        synopsis: "The Joker wreaks havoc and chaos on the people of Gotham, forcing Batman to confront the thin line between heroism and vigilantism.",
        posterUrl: "https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_SX300.jpg",
        averageRating: 4.8
    },
    {
        title: "Inception",
        genre: ["Sci-Fi", "Action", "Adventure"],
        releaseYear: 2010,
        director: "Christopher Nolan",
        cast: ["Leonardo DiCaprio", "Joseph Gordon-Levitt", "Elliot Page"],
        synopsis: "A specialized thief enters people's dreams to steal secrets but is tasked with the impossible: planting an idea into a target's mind.",
        posterUrl: "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_SX300.jpg",
        averageRating: 4.7
    },
    {
        title: "The Godfather",
        genre: ["Crime", "Drama"],
        releaseYear: 1972,
        director: "Francis Ford Coppola",
        cast: ["Marlon Brando", "Al Pacino", "James Caan"],
        synopsis: "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.",
        posterUrl: "https://m.media-amazon.com/images/M/MV5BM2MyNjYxNmUtYTAwNi00MTYxLWJmNWYtYzZlODY3ZTk3OTFlXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_SX300.jpg",
        averageRating: 4.9
    },
    {
        title: "Parasite",
        genre: ["Drama", "Thriller", "Comedy"],
        releaseYear: 2019,
        director: "Bong Joon-ho",
        cast: ["Song Kang-ho", "Lee Sun-kyun", "Cho Yeo-jeong"],
        synopsis: "Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.",
        posterUrl: "https://m.media-amazon.com/images/M/MV5BYWZjMjk3ZTItODQ2ZC00NTY5LWE0ZDYtZTI3MjcwN2Q5NTVkXkEyXkFqcGdeQXVyODk4OTc3MTY@._V1_SX300.jpg",
        averageRating: 4.7
    },
    {
        title: "Dune: Part Two",
        genre: ["Sci-Fi", "Adventure", "Action"],
        releaseYear: 2024,
        director: "Denis Villeneuve",
        cast: ["Timothée Chalamet", "Zendaya", "Rebecca Ferguson"],
        synopsis: "Paul Atreides unites with Chani and the Fremen while on a warpath of revenge against the conspirators who destroyed his family.",
        posterUrl: "https://m.media-amazon.com/images/M/MV5BN2QyZGU4ZDctOWMzMy00NTc5LThlOGQtODhmNDI1NmY5YzAwXkEyXkFqcGdeQXVyMDM2NDM2MQ@@._V1_SX300.jpg",
        averageRating: 4.8
    },
    {
        title: "Oppenheimer",
        genre: ["Drama", "History"],
        releaseYear: 2023,
        director: "Christopher Nolan",
        cast: ["Cillian Murphy", "Emily Blunt", "Matt Damon"],
        synopsis: "The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb.",
        posterUrl: "https://m.media-amazon.com/images/M/MV5BMDBmYTZjNjUtN2M1Zi00N2MzLTk5ZGYtMWUxMzgwOTdlOTU0XkEyXkFqcGdeQXVyMTUzMTg2ODkz._V1_SX300.jpg",
        averageRating: 4.7
    },
    {
        title: "Spiderman: Across the Spider-Verse",
        genre: ["Animation", "Action", "Adventure"],
        releaseYear: 2023,
        director: "Joaquim Dos Santos",
        cast: ["Shameik Moore", "Hailee Steinfeld", "Oscar Isaac"],
        synopsis: "Miles Morales catapults across the Multiverse, where he encounters a team of Spider-People charged with protecting its very existence.",
        posterUrl: "https://m.media-amazon.com/images/M/MV5BMzI0NmVkMjEtYmY4MS00ZDMxLTlkZmEtMzU4MDQxYTMzMjU2XkEyXkFqcGdeQXVyMzQ0MzA0NTM@._V1_SX300.jpg",
        averageRating: 4.9
    }
];

const seedDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/movie-review-platform');
        await Movie.deleteMany({});
        await Movie.insertMany(movies);
        console.log("Database Seeded with High-Quality IMDB Content!");
        process.exit();
    } catch (error) {
        console.error("Seed Error:", error);
        process.exit(1);
    }
};

seedDB();
