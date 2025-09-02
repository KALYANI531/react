// import {useRef, useState } from "react";
// const  Fun =()=>{
//     const [data,setdata]=useState({
//         firstname:"",
//            lastname:"",
//               email:"",
//                  mobileno:"",
//                       password:"",
// });
//  const myfun =()=>{
//     const regex =/[a-z]/
//     const regex1=/ [A-Z]/
//     const regex2=/ [0-9]/
    
//     if(data.firstname=="")
//         alert("enter first name")

//     else if (data.lastname==""){
//         alert("enter lastname")
//     }
//     else if (data.email==""){
//         alert("enter email")
//     }
//     else if (data.mobileno==""){
//         alert("enter mobileno")
//     }
//     else if (data.password==""){
//         alert("enter password")
//     }
//     else{
//         alert("submitted succesfully")
//         console.log(data);
//     }

//  }
 
//     return(
//         <>
//         <input type="text" placeholder="firstname"  onChange={(e)=>(setdata({...data,firstname:e.target.value}))}/>
//         <br /><br />
//         <input type="text" placeholder="lastname"  onChange={(e)=>(setdata({...data,lastname:e.target.value}))} />
//         <br /><br />
//         <input type="email" placeholder="email"  onChange={(e)=>(setdata({...data,email:e.target.value}))} /><br /><br />
//         <input type="number" placeholder="mobileno"  onChange={(e)=>(setdata({...data,mobileno:e.target.value}))} /><br /><br />
//         <input type="password" placeholder="password"   onChange={(e)=>(setdata({...data,password:e.target.value}))}/><br /><br />
//         <button  onClick={()=>{myfun()}}>submit</button>
//         </>
//     )
// }
// export default Fun;

import { useState } from "react";
import { ToastContainer,toast } from "react-toastify";
import { Link,useNavigate } from "react-router-dom";
import "./eventforms.css"

const  Fun =()=>{
  const navigate6 = useNavigate();
      const myfun6=()=>{
          navigate6("/homebutton");
      }
       const [data,setdata]=useState({
    username:"",
    password:""
 });
 const myfun =()=>{
    const regex =/[a-z]/
        const regex1=/[A-Z]/
        const regex2=/[0-9]/
    const regex3 = /[-`~!@#$%^&*()_+={}[\]/"';:,.<>?|]/

    if(data.username==""){
    
      toast.warn('enter user name', {
        position: "top-center",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
        
        });
    }
    else if (data.password==""){
        toast.warn('🤦‍♂️ enter password ', {
            position: "top-center",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "colored",
           
            });
            }
            else if(data.password.length<8){
                toast.warn('🦄password must contain 8 characters!', {
                    position: "top-center",
                    autoClose: 5000,
                    hideProgressBar: false,
                    closeOnClick: false,
                    pauseOnHover: true,
                    draggable: true,
                    progress: undefined,
                    theme: "dark",
                   
                    });
              }else if(!regex.test(data.password)){
                toast.warn('🦄password must contain one lower case letter!', {
                  position: "top-center",
                  autoClose: 5000,
                  hideProgressBar: false,
                  closeOnClick: false,
                  pauseOnHover: true,
                  draggable: true,
                  progress: undefined,
                  theme: "dark",
                 
                  });
              }else if(!regex1.test(data.password)){
                toast.warn('🦄password must contain one uppercase letter!', {
                  position: "top-center",
                  autoClose: 5000,
                  hideProgressBar: false,
                  closeOnClick: false,
                  pauseOnHover: true,
                  draggable: true,
                  progress: undefined,
                  theme: "dark",
                 
                  });
                }
              else if(!regex2.test(data.password)){
                toast.warn('🦄password must contain one digit!', {
                  position: "top-center",
                  autoClose: 5000,
                  hideProgressBar: false,
                  closeOnClick: false,
                  pauseOnHover: true,
                  draggable: true,
                  progress: undefined,
                  theme: "dark",
                 
                  });
              }
              else if(!regex3.test(data.password)){
                alert("Password Must contain one special character")}
                else {
                    // console.log("gettimgg")
                    // // alert("success")
                    // toast.success('login successfully', {
                    //     position: "top-right",
                    //     autoClose: 5000,
                    //     hideProgressBar: false,
                    //     closeOnClick: false,
                    //     pauseOnHover: true,
                    //     draggable: true,
                    //     progress: undefined,
                    //     theme: "light",
                    //     });
                    myfun6(); 
                }
       console.log(data);
            }
            
 
 return(
    
    <div className="conatiner">
      
      <div className="max">

        <h1>Advanture start</h1>
         <h1> let's join with us
        </h1>
        <h3>create and account to join our community</h3>
        <h3>Create an account and access personalized experiences</h3>
      </div>
        <div className="mini">
           <div className="logo">
           <div className="logo1"></div>
          </div>
          <div className="matter">
           <p> hello! welcome back</p>
          </div> 
          <div className="login">
     <div className="user">username</div>       
    <input type="text" placeholder="user name" onChange={(e)=>(setdata({...data,username:e.target.value}))}/>
    <br /><br />
    <div className="pass">password</div>
    <input  type="password" placeholder="password"   onChange={(e)=>(setdata({...data,password:e.target.value}))}/><br/><br />
    <button  onClick={()=>{myfun()}}>login</button>
   
    <ToastContainer/> 
    </div>
    <div className="media">
  <div className="or">or</div>
  <div className="icon">
    <div className="icon1">
    <i class="fa-brands fa-facebook"></i>   
    </div>
    <div className="icon2">
    <i class="fa-brands fa-linkedin"></i>
    </div>
    <div className="icon3">
    <i class="fa-brands fa-google"></i>
    </div>
    
  </div>
    </div>
    <div className="create" onClick={myfun6}>if you have an account ?
      <Link to="/homebutton">go to home</Link>
    
    </div>
     </div>
    </div>
    
 )
}
export default Fun;
