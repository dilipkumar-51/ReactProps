import React from "react";
import ReactDOM from "react-dom/client";
import { movieCards } from "../../Data";

class MovieCards extends React.Component{
    constructor(props){
        super(props);
    }
    render(){
        return (<>
            <div id="movie_card">
                <img id="movie_image" src={this.props.imgSrc} alt={this.props.title}image />
                <h1 id="movie_title">{this.props.title}</h1>
                <h3 id="genre">Genre : {this.props.genre}</h3>
                <p id="description">🍟{this.props.description}</p>
                <h4 id="releaseYear">Release Year : {this.props.releaseYear}</h4>
                <h4 id="rating">Rating : {this.props.rating}⭐</h4>
                <h3 id="duration">Duration : {this.props.duration}</h3>
            </div>
        </>)
    }
}
export {MovieCards,movieCards};
/*
id: 3,
    imgSrc: "https://images.unsplash.com/photo-1505685296765-3a2736de412f",
    title: "Interstellar",
    description: "Space exploration drama",
    genre: ["Sci-Fi", "Drama"],
    releaseYear: 2014,
    rating: 8.6,
    duration: "2h 49m"
*/