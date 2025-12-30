import React from "react";
import ReactDOM from "react-dom/client";
import { productCards } from "../../Data";

class ProductCards extends React.Component{
    constructor(props){
        super(props);
    }
    render(){
        return (<>
            <div id="product_card">
                <img id="product_image" src={this.props.imgSrc} alt={this.props.title}image />
                <h1 id="product_title">{this.props.title}</h1>
                <h3 id="brand">Brand : {this.props.brand}</h3>
                <p id="description">📦{this.props.description}</p>
                <h4 id="price">Price💲 : {this.props.price}</h4>
                <h4 id="rating">Rating : {this.props.rating}⭐</h4>
                <h3 id="inStock">Stock : {this.props.inStock}</h3>
            </div>
        </>)
    }
}
export {productCards,ProductCards};
/*
id: 3,
    imgSrc: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
    title: "Headphones",
    description: "Noise Cancelling",
    brand: "Sony",
    price: 12999,
    rating: 4.4,
    inStock: true
*/