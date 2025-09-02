import React from "react";
import { useState } from "react";
import './card.css'
 import myimage from "./images 1.jpeg"
 import myimage1 from "./image 4.jpeg"
  import myimage2 from "./images 5.jpeg" 
import myimage3 from './image 6.jpeg'
import myimage4 from './images 7.jpeg'
import myimage5 from './images 8.jpg'
const Card =()=>{
  const[test,settest]= useState();
  const myimg =[
    <img src={myimage} alt="image1" height={200} width={200}/>,
      <img src={myimage1} alt="image1" height={200} width={200}/>,
    <img src={myimage2} alt="image1" height={200} width={200}/>,
    <img src={myimage3} alt="image1" height={200} width={200}/>,
    <img src={myimage4} alt="image1" height={200} width={200}/>,
    <img src={myimage5} alt="image1" height={200} width={200}/>
    
]
const Myfun =()=>{
 let ran = Math.floor(Math.random()*myimg.length);
 console.log(ran)
 settest(myimg[ran])
    
}
  return(
    <div>
      <div className="container">
        <div className="card">{test}</div>
        <button onClick={Myfun}>click once</button></div>
        
    </div>
  )
}
export default Card;