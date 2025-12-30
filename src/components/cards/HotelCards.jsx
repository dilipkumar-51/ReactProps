import React from "react";
import ReactDOM from "react-dom/client";
import { hotelCards } from "../../Data";
class HotelCards extends React.Component{
    constructor(props){
        super(props);
    }
    render(){
        return (<>
            <div id="hotel_card">
                <img id="hotel_image" src={this.props.imgSrc} alt="" />
                <h1>{this.props.title}</h1>
                <p><i>{this.props.description}</i></p>
                <span>📍 <b>{this.props.location}</b></span>
                <b> | Price/Night: {this.props.pricePerNight}</b>
                <p>Rating: {this.props.rating}⭐</p>
                <p>Amenities : {this.props.amenities.join(', ')}.</p>
            </div>
        </>)
    }
}
export {hotelCards,HotelCards};