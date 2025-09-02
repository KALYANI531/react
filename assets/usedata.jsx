import axios from "axios";
import { useEffect, useState } from "react";
const Userdetails = ()=>{
    const [userdata,setuserdata]=useState([]);
    useEffect(()=>{
        console.log("testing")
        axios.get("http://localhost:7000/get-user-data")
        .then((result)=>{
            console.log(result.data);
            setuserdata(result.data);
        })
        .catch((er)=>{
            console.log(er);
        })
    }, [])
    return(
        <>
        <h1>
          userdetails  </h1>
          {
            userdata.map((item,index)=>{
                return(
                    <div key={index}></div>
                )
            })
          }
          </>
    )
}
export default Userdetails