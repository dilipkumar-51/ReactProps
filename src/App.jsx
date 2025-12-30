import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './index.css';
import Child from './Child';
import {bikesData} from './Data';
import Cards from './Cards.jsx';
// import { scrollLeft,scrollRight } from './ScrollButton.jsx';

let scrollAmount = 0;
function scrollLeft(){
  let bikeImgDivision = document.getElementById("bike_images_div");
  if(scrollAmount < 0)
    {
      scrollAmount+= 24.7;
      bikeImgDivision.style.transform=`translateX(${scrollAmount}vw)`;
    }
  } 
  function scrollRight(){
    let bikeImgDivision = document.getElementById("bike_images_div");
    if(scrollAmount > -197)
    {
      scrollAmount-= 24.7;
      bikeImgDivision.style.transform=`translateX(${scrollAmount}vw)`;
    }
      console.log(scrollAmount);
}

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <button id="scroll_left_button" onClick={scrollLeft}><span id='left_arrow'>◀</span></button>
      <button id="scroll_right_button" onClick={scrollRight}><span id='right_arrow'>▶</span></button>
      <div id='bike_images_div'>
        {
          bikesData.map(res => (
            <Child src={res.src} name={res.name} cc={res.cc} isSold={res.isSold} quantity={res.quantity} specs={res.specs} />
          ))
        }
      </div>
      <Cards/>
    </>
  )
}

export default App;
