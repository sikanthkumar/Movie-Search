import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

const MovieModal = ({ imdbID, onClose }) => {
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    const fetchMovie = async () => {
      const res = await fetch(
        `https://www.omdbapi.com/?apikey=${process.env.REACT_APP_OMDB_API_KEY}&i=${imdbID}&plot=full`
      );
      const data = await res.json();
      setMovie(data);
    };

    fetchMovie();
  }, [imdbID]);

  if (!movie) return null;

  return (
    <motion.div className="modal-overlay" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <motion.div className="modal" onClick={(e) => e.stopPropagation()} initial={{ scale: 0.8 }} animate={{ scale: 1 }}>
        <button className="close-button" onClick={onClose}></button>
        <h2>{movie.Title}</h2>
        <img src={movie.Poster} alt={movie.Title} />
        <p><strong>Year:</strong> {movie.Year}</p>
        <p><strong>Plot:</strong> {movie.Plot}</p>
        <p><strong>Genre:</strong> {movie.Genre}</p>
        <p><strong>Actors:</strong> {movie.Actors}</p>
        <p><strong>IMDB Rating:</strong> {movie.imdbRating}</p>
      </motion.div>
    </motion.div>
  );
};

export default MovieModal;
