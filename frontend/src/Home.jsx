import React, { useEffect, useState } from 'react'
import Navbar from './Navbar'
import "./Home.css"
import Movielist from './Movielist'
// import Contact from './Concact'

const Home = () => {
  const [cartCount, setCartCount] = useState(0);
  const [favCount, setFavCount] =useState(0);

   const fetchMoovies = async () => {
          try{
            const response = await fetch("http://localhost:5000/cartmovies");
            const data = await response.json();
            console.log(data);
            setCartCount(data.length);
          } catch(error) {
            console.log("Error fetching movies:", error)
          }
        }
        useEffect(() => {
            fetchMoovies();
          }, []);
  
              
                const fetchmoovies = async () => {
                  try{
                    const response = await fetch("http://localhost:5000/favmovies");
                    const data = await response.json();
                    console.log(data);
                    setFavCount(data.length);
                  } catch(error) {
                    console.log("Error fetching movies:", error)
                  }
                }
              useEffect(() => {
                fetchmoovies();
              }, []);
  return (
    <>
      <Navbar cartCount={cartCount}
      setCartCount={setCartCount}
      favCount={favCount}
      setFavCount={setFavCount}/>
      <Movielist 
      cartCount={cartCount}
      setCartCount={setCartCount}
      favCount={favCount}
      setFavCount={setFavCount} 
      />
      {/* <Contact/> */}
    </>
  );
};

export default Home;
