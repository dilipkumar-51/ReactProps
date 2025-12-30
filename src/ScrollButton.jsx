let bikeImgDivision = document.getElementById("bike_images_div");
let scrollAmount = 0;
function scrollLeft(){
    scrollAmount-= 20;
    bikeImgDivision.style.transform=`translateX(${scrollAmount}vw)`;
} 
function scrollRight(){
    scrollAmount+= 20;
    bikeImgDivision.style.transform=`translateX(${scrollAmount}vw)`;
}

export {scrollLeft,scrollRight};