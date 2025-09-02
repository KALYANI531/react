import React from "react"
import Header from "./eventheader"
import Headers from "./header1"
import Footer from "./eventfooter"
import { Link, Outlet } from "react-router-dom"

const Mainpage=()=>{
    return(
        <>
        <Header/>
      <Headers/>
        <Outlet></Outlet>
        
        <Footer/>
        </>
    )
}
export default Mainpage