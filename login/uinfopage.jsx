import {useState } from "react"

 import { useNavigate,Link,Outlet } from "react-router-dom";

const Myfun =()=>{
   const [state,setstate] =useState({
         username:"",
         rollno:"",
         age:""
   });
    const navigate=useNavigate();
     const navs =()=>{
        navigate("/tablepage");
     }
  
   const Fun =()=>{
      if(state.username==""){
        alert("enter username!")
      }
      else if(state.rollno==""){
        alert("enter rollno!")
      }
      else if(state.age==""){
        alert("enter age!")
      }
      console.log(state);
   }
    return (
        <>
        <h1>userform</h1>
        <label>username:</label>
        <input type="text" placeholder="name"  onChange={(e)=>(setstate({...state,username:e.target.value}))}  /><br /><br />   
        <label>rollno:</label>
        <input type="text" placeholder="rollno" onChange={(e)=>(setstate({...state,rollno:e.target.value}))} /><br /><br />  
        <label>age:</label>
        <input type="number" placeholder="age" onChange={(e)=>(setstate({...state,age:e.target.value}))}/><br /><br />  
        <button onClick={()=>{Fun()}}>hey</button> 
      
            <Link to ="/tablepage">tables</Link>
            
         <button onClick={navs}>navigate</button> 
        </>
    )
}
export default Myfun