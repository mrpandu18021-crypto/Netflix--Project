const mongoose = require('mongoose');


const movieSchema = new mongoose.Schema({
    img:{type : String, required: true},
    name:{type : String, required: true},
    genre:{type : String, required: true},
    rating:{type : String, required: true},
    isCart :{type : Boolean, required: false},
    isFav: {type : Boolean, required: false}
}, {timestamps: true });

const Movie = mongoose.model('Movie', movieSchema);
module.exports = Movie;
