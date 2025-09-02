import axios from "axios";
import { useState } from "react"
const Form =()=>{
    const [UserName,setuserName]=useState("");
    const [Userpassword,setuserpassword]=useState("");
    const UserNamefun=(event)=>{
        setuserName(event.target.value);
    }
    const Userpasswordfun=(event)=>{
        setuserpassword(event.target.value);
    }
    const submitData=()=>{
        const myuserdata ={
            UserName:UserName,
            Userpassword:Userpassword
        }
        axios.post("http://localhost:7000/add-user", myuserdata)
        .then((result)=>{
            console.log(result);
        })
        .catch((er)=>{
             console.log(er);
        })
        console.log(UserName,"",Userpassword)
    }
    return(
        <>
        <div className="">
            UserName: <input type="text" placeholder="user name" onChange={UserNamefun}></input>
            <br/>
            Userpassword: <input type="password" placeholder="enter password" onChange={Userpasswordfun}></input>
            <br/>
            <button onClick={submitData}>submit</button>
        </div>
        </>
    )
}
export default Form