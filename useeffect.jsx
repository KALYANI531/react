import { useState, useEffect } from "react";
const Effect =()=>{
    const [effect,seteffect]=useState(0);
    const [effe,seteffe]=useState(0);
    useEffect(()=>{
        document.title = `my title${effect}`
        console.log("hi helllo");
        
    },[effect])
    return(
        <div>
        <div>use effect</div>
        <button onClick={()=>seteffect(effect+1)}>onclick</button>
        <br />
        {/* <button onClick={()=>seteffe(effe+1)}>onclick</button> */}
        <br />
        <div>number:{effect}</div>
        <br />
        {/* <div>number:{effe}</div> */}
        </div>
    )
}
export default  Effect;