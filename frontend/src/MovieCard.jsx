
//import { useState } from "react";
import "./MovieCard.css";

const MovieCard = ({id, img , name , genre , rating , cartCount , setCartCount, favCount, setFavCount}) => {
  // for cart
  const updateMovie = async() => {
    try {
      const response = await fetch(`http://localhost:5000/movies/${id}`, {
        method: "PUT",
        headers: {
          "Content-type" : "application/json"
        },
        body: JSON.stringify({isCart:true}),
      });
      if(response.ok){
        setCartCount(cartCount+1);
        alert("Movie added to cart successfully");
      }
    } catch (error) {
      alert("Failed to add movie to cart");
    }
  }

  // for fav
const updatefavMovie = async() => {
    try {
      const response = await fetch(`http://localhost:5000/movies/${id}`, {
        method: "PUT",
        headers: {
          "Content-type" : "application/json"
        },
        body: JSON.stringify({isFav:true}),
      });
      if(response.ok){
        setFavCount(favCount+1);
        alert("Movie added to favourites successfully");
      }
    } catch (error) {
      alert("Failed to add movie to favourites");
    }
  }



  return (
    <div className="movie-card">
      <img
        src={img}
        alt="Avengers Endgame"
        className="movie-poster"
      />
      <div className="movie-overlay">
        
        <h3>{name}</h3>
        <p>{genre}</p>
        <p>{rating}</p>

        <div className="actions">
          <button className="fav-btn" onClick={() => updatefavMovie()}>❤ Favourite</button>
          <button className="cart-btn" onClick={() => updateMovie()}>＋ Add to Cart</button>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;