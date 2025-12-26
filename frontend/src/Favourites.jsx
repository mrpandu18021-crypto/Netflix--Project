import React, {useEffect, useState} from 'react' 
import Navbar from './Navbar'
import MovieCard from './MovieCard';

const Favourites = () => {
   const [favmovies, setfavMovies] = useState([]);
  const [favCount, setFavCount] = useState(0);
    
      const fetchmoovies = async () => {
        try{
          const response = await fetch("http://localhost:5000/favmovies");
          const data = await response.json();
          console.log(data);
          setfavMovies(data);
          setFavCount(data.length)
        } catch(error) {
          console.log("Error fetching movies:", error)
        }
      }
    useEffect(() => {
      fetchmoovies();
    }, []);
  return (
    <>
      <Navbar favCount={favCount}/>
    <div style={{ display: "flex", flexDirection: "row", gap: "20px" }}>
      {favmovies.map((favmovie , index) => (
        <MovieCard
          id={favmovie._id}
          img={favmovie.img}
          name={favmovie.name}
          genre={favmovie.genre}
          rating={favmovie.rating}
/>

      ))}
     </div>
    </>
    
  )
}

export default Favourites;
