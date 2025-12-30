import React from "react";
import ReactDOM from "react-dom/client";
import {HotelCards,hotelCards} from "./components/cards/HotelCards";
import { MovieCards,movieCards } from "./components/cards/MovieCards";
import { FoodCards,foodCards } from "./components/cards/FoodCards";
import { ProductCards,productCards } from "./components/cards/ProductCards";
export default class Cards extends React.Component{
    constructor(props){
        super(props);
    }
    render(){
        return (<>
            {
                hotelCards.map(res => {
                    return (
                        <HotelCards imgSrc={res.imgSrc} title={res.title} description={res.description} location={res.location} rating={res.rating} amenities={res.amenities} pricePerNight={res.pricePerNight}/> 
                    )
                })
            }
            {
                foodCards.map(res => {
                    return(
                            <FoodCards imgSrc={res.imgSrc} title={res.title} category={res.category} description={res.description} price={res.price} rating={res.rating}/>                    
                    )
                })
            }
            {
                movieCards.map(res => {
                    return (
                        <MovieCards imgSrc={res.imgSrc} title={res.title} description={res.description} genre={res.genre} releaseYear={res.releaseYear} rating={res.rating} duration={res.duration}/>
                    )
                })
            }
            {
                productCards.map(res => {
                    return (
                        <ProductCards imgSrc={res.imgSrc} title={res.title} description={res.description} brand={res.brand} price={res.price} rating={res.rating} inStock={res.inStock}/>
                    )
                })
            }
        </>)
    }
}
