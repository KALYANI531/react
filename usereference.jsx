import { useState,useEffect,useRef } from "react";
const Ref =()=>{
   const myref =useRef(0);
   console.log("testing");
   
   return(
    <>
    <h1>use reference</h1>
    <button>onClick</button>
    <div>value:{myref.current +=1}</div>
    </>
   )
}

export default Ref;