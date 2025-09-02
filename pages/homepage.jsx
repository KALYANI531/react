import { Link, Outlet, useNavigate } from "react-router-dom"
import Header from "./header"
import Footer from "./footer"
const Homepage=()=>{
    const navigate = useNavigate();
    const myfun=()=>{
        navigate("/users");
    }
    return(
        <>
        <Header/>
        <h1>homepage</h1>
        <ul>
            <li><Link to="/aboutpage">aboutpage</Link></li>
            <li><Link to="/contactpage">contact</Link></li>
           <li><Link to="/signup">signup</Link></li>
            <li><Link to="/users?name=aditya&id=123">users</Link></li>
            <li><Link to="/usedetails">userdetails</Link></li>
        </ul>
        <button onClick={myfun}>navigate</button>
        <Outlet></Outlet>
        <Footer/>
        </>
    )
}
export default Homepage