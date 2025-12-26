import React, { useState } from "react"
import Navbar from './Navbar'
import './AddMovie.css'

const AddMovie = () => {
    const [formdata, setFormdata] = useState({
        img: "",
        name: "",
        genre: "",
        rating:""
    })
    const addmovie = async (e) => {
        e.preventDefault();

        const response = await fetch("http://localhost:5000/movies",{
            method: "POST",
            headers: {
                "Content-Type" : "application/json"
            },
            body: JSON.stringify(formdata)
        })
        if(response.ok) {
          alert("Movie added successfully!");
          setFormdata({
            img: "",
            name: "",
            genre: "",
            rating:""
          })
        }
    }
    console.log(formdata.img)
  return (
    <>
      <Navbar />
      <div className="add-movie-container">
        <div className="add-movie-box">
          <h1>Add Movie</h1>
          <form>
            <input type="text" placeholder="Image URL"
             onChange={(e) => setFormdata({...formdata, img: e.target.value})}
             value={formdata.img}
             />
            <input type="text" placeholder="Movie Name" 
            onChange={(e) => setFormdata({...formdata, name: e.target.value})}
             value={formdata.name}
            />
            <input type="text" placeholder="Genre" 
            onChange={(e) => setFormdata({...formdata, genre: e.target.value})}
             value={formdata.genre}
            />
            <input type="text" placeholder="Rating"
            onChange={(e) => setFormdata({...formdata, rating: e.target.value})}
             value={formdata.rating} 
            />
            <button onClick={addmovie} type="submit">Add Movie</button>
          </form>
        </div>
      </div>
    </>
  )
}

export default AddMovie;

