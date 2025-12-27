const express = require('express');
const server = express();
const PORT = 5000;
const mongoose = require('mongoose');
const Movie = require('./models/movies.model');
const User = require('./models/user.model');
const cors = require('cors');



server.use(express.json());
server.use(express.urlencoded({ extended: true}));

const corsOptions = {
    origin: 'http://localhost:3000',
    optionsSuccessStatus: 200
};

server.use(cors(corsOptions));

mongoose.connect('mongodb://127.0.0.1:27017/rahuldb').then(() => {
    console.log('Connected to mongoDB');
}).catch(err => {
    console.error('Falied to connect to mongo DB', err)
});

server.post("/movies", async (req, res) => {
    console.log(req.body);
    try{
        const {img, name, genre, rating, isCart, isFav} = req.body;
        const newMovie = new Movie({img, name, genre, rating, isCart, isFav});
        await newMovie.save();
        res.status(201).json(newMovie);
    } catch(error){
        console.log(error);
        res.status(500).json({error: 'Failed to create movie'});

    }
});

server.get("/movies", async(req, res) => {
    try {
        const movies = await Movie.find();
        res.status(200).json(movies);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch movies'});
    }
});

server.get("/cartmovies", async(req, res) => {
    try {
        const movies = await Movie.find({isCart: true});
        res.status(200).json(movies);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch movies'});
    }
});

server.get("/favmovies", async (req, res) => {
  try {
    const movies = await Movie.find({ isFav: true });
    res.status(200).json(movies);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch favourite movies" });
  }
});




server.put("/movies/:id", async(req, res) => {
    try {
        const {id} = req.params;
        const {img, name, genre, rating, isCart, isFav} = req.body;
        const updatedMovie = await Movie.findByIdAndUpdate(id, {img, name, genre, rating, isCart, isFav});
        if(!updatedMovie) {
            return res.status(404).json({error: "Movie not found"})
        }
        res.status(200).json(updatedMovie);
    } catch (error) {
        res.status(500).json({error: "Failed to update movie"});
    }
});


server.delete("/movies/:id", async(req, res) =>{
    try {
        const {id} = req.params;
        const deletedMovie = await Movie.findByIdAndDelete(id);
        if(!deletedMovie) {
            return res.status(404).json({error: "Movie not found"})
        }
         res.status(200).json(deletedMovie);
    } catch (error) {
        res.status(500).json({error: "Failed to deleted movie"});
    }
});



server.post("/signup", async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ error: "User already exists" });
    }

    const newUser = new User({
      username,
      email,
      password,
      role: "user"
    });

    await newUser.save();
    res.status(201).json({ message: "Signup successful" });

  } catch (error) {
    res.status(500).json({ error: "Signup failed" });
  }
});


server.post("/login", async(req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email, password });
        if(!user){
            return res.status(404).json({error: 'Invalid email or password'})
        }
        res.status(200).json(user);
    } catch (error) {
        return res.status(500).json({ error: 'Failed to login user'});
    }
});

server.listen(PORT, () =>{
    console.log(`Server is running on http://localhost:${PORT}`);
});
