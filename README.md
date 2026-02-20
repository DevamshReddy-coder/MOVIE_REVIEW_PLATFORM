# CineCritiq - Movie Review Platform

A premium movie review platform built with React, Node.js, and MongoDB.

## Features
- **Modern UI**: Cinematic dark-themed design with glassmorphism and smooth animations.
- **Movie Browsing**: Filter by genre, search by title, and sort by rating or release date.
- **User Authentication**: Secure JWT-based registration and login system.
- **Reviews & Ratings**: Share your thoughts and rate movies from 1-5 stars.
- **Watchlist**: Keep track of movies you want to see.
- **Personalized Profile**: View your review history and manage your watchlist.
- **Responsive Design**: Optimized for both desktop and mobile devices.

## Tech Stack
- **Frontend**: React (Vite), React Router, Framer Motion, Lucide React, Axios.
- **Backend**: Node.js, Express, MongoDB, Mongoose.
- **Security**: JWT Authentication, Bcrypt password hashing.

## Setup Instructions

### Prerequisites
- Node.js installed
- MongoDB installed and running locally

### Backend Setup
1. Navigate to the `backend` folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file (one is provided by default):
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/movie-review-platform
   JWT_SECRET=your_jwt_secret
   ```
4. Seed the database with initial movie data:
   ```bash
   node seed.js
   ```
5. Start the server:
   ```bash
   npm run dev
   ```

### Frontend Setup
1. Navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## API Documentation

### Auth
- `POST /api/auth/register`: Register a new user
- `POST /api/auth/login`: Login user

### Movies
- `GET /api/movies`: Get all movies (supports filtering, sorting, pagination)
- `GET /api/movies/:id`: Get movie details and reviews
- `POST /api/movies`: Create a new movie (Admin only)

### Reviews
- `POST /api/movies/:id/reviews`: Add a review for a movie

### Users
- `GET /api/users/:id`: Get user profile (watchlist and history)
- `POST /api/users/:id/watchlist`: Add movie to watchlist
- `DELETE /api/users/:id/watchlist/:movieId`: Remove movie from watchlist

## Development Notes
- Using Context API for state management to keep it lightweight yet powerful.
- Framer Motion for premium micro-interactions.
- Mongoose post-save hooks automatically calculate and update average movie ratings.
