import React from "react";
import { useState } from "react";
const Myfun =()=>{
   
    const myarr = [{id:1,name:"kalyani",rollno:"1234",mobileno:"1234567890"},
        {id:2,name:"raji",rollno:"2345",mobileno:"34567890123"},
        {id:3,name:"leela",rollno:"4567",mobileno:"098765432"},
        {id:4,name:"kumari",rollno:"6789",mobileno:"234523456"},
        {id:5,name:"kalyani",rollno:"1234",mobileno:"1234567890"}
    ]
    const [state,setstate]=useState(myarr);
    return (
        <>
        {state.map((item,index)=>{
          return <div key={index}>
            <div>{item.id}</div>
            <h1>{item.name}</h1>
            <h1>{item.rollno}</h1>
            <h1>{item.mobileno}</h1>
          </div>
        })}
        </>
    )
}
export default Myfun;