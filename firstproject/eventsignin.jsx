import { useState } from "react";
import { ToastContainer,toast } from "react-toastify";
import './eventsignin.css'
import { Link ,useNavigate} from "react-router-dom";
const Sign=()=>{
   const navigate5 = useNavigate();
      const myfun5=()=>{
          navigate5("/eventforms");
      }
  const [data,setdata]=useState({
    username:"",
    password:"",
    email:"",
    mobileno:""
});
const Signup=()=>{
  const EmailRegex = /[a-zA-Z\d]+@[a-zA-Z]+\.[a-z]/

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
    else if(data.email===""){
      toast.warn(' enter email', {
        position: "top-center",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
       
        });
    }else if(!EmailRegex.test(data.email)){
      toast.warn(' enter valid email', {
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
    else if(data.mobileno===""){
      toast.warn(' enter mobile no', {
        position: "top-center",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
       
        });
    }else if(data.mobileno.length!=10){
      toast.warn(' enter valid mobile no', {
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
                else{
                    // console.log("gettimgg")
                    // alert("success")
                    // toast.success('sign in successfully', {
                    //     position: "top-right",
                    //     autoClose: 5000,
                    //     hideProgressBar: false,
                    //     closeOnClick: false,
                    //     pauseOnHover: true,
                    //     draggable: true,
                    //     progress: undefined,
                    //     theme: "light",
                    //     });
                    myfun5();  
                       
                }
                
                
            }
            
return(
  <div>
    <div className="container">
      <div className="sign1">
         <div className="matter1">
          <div className="image"></div>
          <div className="info">
            <h4>Eiusmod tempor</h4>
            <p>lorem ipsum dolor site amet,consectetur
              adipiscing elit,sed do eiusmod tempor incididunt ut labore
            </p>
          </div>
         </div>
         <div className="matter2">
         <div className="image1"></div>
         <div className="info1">
         <h4>Eiusmod tempor</h4>
            <p>lorem ipsum dolor site amet,consectetur
              adipiscing elit,sed do eiusmod tempor incididunt ut labore
            </p>
         </div>
         </div>
         <div className="matter3">
         <div className="image2"></div>
         <div className="info2">
         <h4>Eiusmod tempor</h4>
            <p>lorem ipsum dolor site amet,consectetur
              adipiscing elit,sed do eiusmod tempor incididunt ut labore
            </p>
         </div>
         </div>
      </div>
      <div className="sign2">
         
      <h1 >Sign up into your account</h1>
      <br />
        <div className="back">
         
        <div className="username"> enter username</div>       
          <input type="text" placeholder="username" onChange={(e)=>(setdata({...data,username:e.target.value}))}/>
          
          <div className="email"> enter email</div>       
          <input type="email" placeholder="email" onChange={(e)=>(setdata({...data,email:e.target.value}))}/>
          
          <div className="password"> enter password</div>       
          <input type="password" placeholder="password" onChange={(e)=>(setdata({...data,password:e.target.value}))}/>
          <div className="mobile no"> entermobile no</div>       
          <input type="number" placeholder="mobile no" onChange={(e)=>(setdata({...data,mobileno:e.target.value}))}/>
          <button  onClick={()=>{Signup()}}>sign in
            
          </button>
          <ToastContainer/>
        </div>
        <div className="icons">
          <div onClick={myfun5}>if you already signin than go to login ?<Link to="/eventforms">click here</Link> </div>
          <br />
          <div className="mainicon">
          <div className="icons1"><i class="fa-brands fa-facebook"></i> </div><br />
          <div className="icons2"> <i class="fa-brands fa-linkedin"></i></div><br />
          <div className="icons3"><i class="fa-brands fa-google"></i></div></div>

        </div>
    
      </div>

    </div>
  </div>
)
}
export default Sign