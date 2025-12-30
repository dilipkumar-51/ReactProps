import React from "react";
import ReactDOM from "react-dom/client";
import { foodCards } from "../../Data";

class FoodCards extends React.Component{
    constructor(props){
        super(props);
    }
    render(){
        return (<>
            <div id="food_card">
                <img id="food_image" src={this.props.imgSrc} alt={this.props.title}image />
                <h1 id="food_title">{this.props.title}</h1>
                <h3 id="cuisine">Cuisine : {this.props.category}</h3>
                <p id="description">🍟{this.props.description}</p>
                <h4 id="price">Price: 💲{this.props.price}</h4>
                <h4 id="rating">Rating: {this.props.rating}⭐</h4>
            </div>
        </>)
    }
}
export {foodCards,FoodCards};
/**
 * id: 1,
    imgSrc: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092",
    title: "Cheese Pizza",
    description: "Loaded with extra cheese",
    category: "Italian",
    price: 299,
    rating: 4.5,
    isVeg: true
 */