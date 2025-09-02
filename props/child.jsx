import React from "react";
const Child = (props) => {
    const {myname,mydata} = props;
    console.log(mydata);
    return(
         <>
         <h1>Child</h1>
         <h1>Name:{props.name}</h1>
         <h2>college : {props.clg}  phone:{props.phone}</h2>
         {
            mydata.map((item) =>{
                return <div>
                    <p>Name : {item.Name}</p>
                    <p> Cost : {item.cost}</p>
                    <p> Registerno : {item.regno}</p>
                </div>
            })
         }

         {/* <p>name:{mydata[0].Name}</p>
         <p>Cost:{mydata[0].cost}</p>
         <p>Register:{mydata[0].regno}</p>
         <p>{mydata.length}</p> */}
         
         
         </>
    )
}
export default Child;