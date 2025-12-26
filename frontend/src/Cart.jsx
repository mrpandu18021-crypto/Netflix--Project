import React, { useEffect, useState } from 'react'
import Navbar from './Navbar'
import MovieCard from './MovieCard';


const Cart = () => {
   const [cartmovies, setcartMovies] = useState([]);
   const [cartCount, setCartCount] = useState(0);

  
    const fetchMoovies = async () => {
      try{
        const response = await fetch("http://localhost:5000/cartmovies");
        const data = await response.json();
        console.log(data);
        setcartMovies(data);
        setCartCount(data.length)
      } catch(error) {
        console.log("Error fetching movies:", error)
      }
    }
  useEffect(() => {
    fetchMoovies();
  }, []);


  return (
    <>
    <Navbar cartCount={cartCount}/>
     <div style={{ display: "flex", flexDirection: "row", gap: "20px" }}>
      {cartmovies.map((movie , index) => (
        <MovieCard
        key={index}
        id ={movie._id}
        img={movie.img}
        name={movie.name}
        genre={movie.genre}
        rating={movie.rating}
        />
      ))}
     </div>
    </>
  )
}

export default Cart;
