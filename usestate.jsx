// import React from "react";
// import { useState } from "react";

// const Uses = () => {
//     const [test , setTest] = useState(0);
//     const increment =()=>{
//         if(test<20)
// setTest(test + 1);
//          else{
//         alert("grater than 20 is not display to the number");
//          }
        
//     }

//     const reset =()=>{
//         setTest(0);
//     }
//     const decrement = ()=>{
       
//         if(test>0)
//             setTest(test -1); 
//         else{
//             alert("decrement is end of the 0")
//         }  
//     }
 
// return(
//     <>
//     <h1>useState</h1>
//     <h1>number:{test}</h1>
//     <button onClick={increment}>increment</button>
//     <button onClick={reset}>reset</button>
//     <button onClick={decrement}>decrement</button>
//     </>
// )
// }
// export default Uses;

import React from "react";
import { useState } from "react";
import img1 from './images 1.jpeg'
import img2 from './image 3.jpg'
import img3 from './image 6.jpeg'
const Usestate =()=>{
  const [use,setuse]=useState(0);
  let myarr=[
    <img src={img1} alt="image"  height={200} width={200}/>,
    <img src={img2} alt="image"  height={200} width={200}/>,
    <img src={img3} alt="image"  height={200} width={200}/>

  ]
const Myfun=()=>{


     let ran = Math.floor(Math.random()*myarr.length);
     console.log(ran);
     setuse(myarr[ran]);  
}


    return(
        <>
        <h1>display random images</h1>
        <div>{use}</div>
        <button onClick={Myfun}>click again</button>
         
            </>
    )
}
export default Usestate;