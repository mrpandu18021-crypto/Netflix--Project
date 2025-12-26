import "./MovieCard.css";

const MovieCard = () => {
  return (
    <div className="movie-card">
      <img
        src="https://th.bing.com/th/id/OIP.vKmUlmY9zp9f9M10UlT3mAHaK-?w=131&h=195&c=7&r=0&o=7&cb=ucfimg2&dpr=1.3&pid=1.7&rm=3&ucfimg=1"
        alt="Avengers Endgame"
        className="movie-poster"
      />

      <div className="movie-overlay">
        <h3>Avengers Endgame</h3>
        <p className="genre">Action • Sci-Fi</p>
        <p className="rating">⭐ 8.4</p>

        <div className="actions">
          <button className="fav-btn">❤ Favourite</button>
          <button className="cart-btn">＋ Cart</button>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
MovieCard.jsx