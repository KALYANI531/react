import React from "react";
import  styles from './header.jsx';
import { Link } from "react-router-dom";
const Head =()=>{
    return(
        <>
        <Link to="/findblock" className={styles.navLink}>Find Block</Link>
       </>
    )
}
export default Head;