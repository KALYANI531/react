import React from "react"
import styles from './mainpage.module.css'
import { Link,useNavigate } from "react-router-dom"

const Header = () => {
    const navigate4 = useNavigate();
    const myfun4=()=>{
        navigate4("/eventsignin");
    }
    const navigate5 = useNavigate();
    const myfun5=()=>{
        navigate5("/eventforms");
    }
    return (
        <div className={styles.header}>

            <div className={styles.head}>
                <div className={styles.logo}> </div>
                <h1 className={styles.heading}>BK events</h1>
                <button onClick={myfun4} className={styles.btn}><Link to="/evensignin">sign in </Link> </button>
                <button onClick={myfun5} className={styles.login}><Link to="/evenforms">login </Link></button>
            </div>

        </div>
        
    )
}
export default Header