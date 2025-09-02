import React from "react";
import { useState } from "react";
import './holi.css'
const Boolean =()=>{
    const [test,settest] = useState(false);
    const True =()=>{
        
       settest(true);
       
    }
    const False =()=>{
        settest(false);
     }
    return(
         <div>
        {/* <h1 className={styles.one}>boolean:{value}</h1>
        <button className={styles.btn} onClick={change}>change</button>
        <button className={styles.btn1} onClick={reset}>reset</button> */}
        <div className={test ?"red" : "green"}>
            { test ? "true" : "false"}
        </div>
        <button onClick={True}>change</button>
        <button onClick={False}>reset</button>
        </div>
        )
}
export default Boolean;