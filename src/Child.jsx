import React from "react";
import ReactDOM from "react-dom/client";

export default class Child extends React.Component{
    constructor(props){
        super(props)
    }
    render(){
        console.log(this.props)
        return (
            <>
                <div id="images_div">
                    <img id="bike_image" src={this.props.src} alt="CBR1000RR" />
                    <h1 id="bike_name">{this.props.name}</h1>
                    <h3>Cubic Capacity : {this.props.cc}cm<sup>3</sup> <br /> Sold : {this.props.isSold} | Quantity : {this.props.quantity}<br />Specs : {this.props.specs[0]}, {this.props.specs[1]}</h3>
                    {/* */}
                </div>
            </>
        )
    }
}