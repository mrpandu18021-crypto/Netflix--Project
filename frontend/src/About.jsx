import React from 'react'
import Navbar from './Navbar'
import './Aboutus.css'

const About = () => {
  return ( 
    <>
      <Navbar/>
      <div className="about-container">
        <h1>About Netflix</h1>

        <p>
          “Netflix is a world-leading streaming platform where you can enjoy movies, web series, TV shows, and documentaries — anytime, anywhere.”
        </p>

        <p>
          “Netflix’s goal is to provide users with high-quality entertainment with zero ads and unlimited content. You can easily watch it on your mobile, laptop, tablet, or smart TV.”
        </p>

        <h2>Why Choose Netflix?</h2>

        <ul>
          <li>🎥 Unlimited movies & web series</li>
          <li>📱 Watch on any device</li>
          <li>🚫 No advertisements</li>
          <li>⚡ Fast & smooth streaming</li>
          <li>🌍 Content in multiple languages</li>
        </ul>

        <p>
          Netflix har user ke liye personalized recommendations deta hai,
          taaki aapko wahi content mile jo aapko pasand ho.
        </p>

        <p className="tagline">
          Enjoy your favourite shows and movies with Netflix — Anytime. Anywhere.
        </p>
      </div>
    </>
  )
}

export default About