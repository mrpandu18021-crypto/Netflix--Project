//import React from 'react'
import React,  { useEffect, useState } from 'react'
import MovieCard from './MovieCard';

const Movielist = ({ cartCount, setCartCount, favCount, setFavCount }) => {

  const [movies, setMovies] = useState([]);

  const fetchMoovies = async () => {
    try{
      const response = await fetch("http://localhost:5000/movies");
      const data = await response.json();
      console.log(data);
      setMovies(data);
    } catch(error) {
      console.log("Error fetching movies:", error)
    }
  }
useEffect(() => {
  fetchMoovies();
}, []);

  return (
    <div style={{ display: "flex", flexDirection: "row", gap: "20px" }}>
      {movies.map((movie) => (
        <MovieCard
        id={movie._id}
        key={movie._id}
        img={movie.img}
        name={movie.name}
        genre={movie.genre}
        rating={movie.rating}
        cartCount={cartCount}
        setCartCount={setCartCount}
         favCount={favCount}
         setFavCount={setFavCount}
        />
      ))
      }
    </div>
  )
}

export default Movielist;




