import styles from './mainpage.module.css'
import eventImage from './eventimg4.jpeg';
import { Link,Outlet,useNavigate } from 'react-router-dom';
const Headers =()=>{
    const navigate = useNavigate();
    const myfun=()=>{
        navigate("/eventsignin");
    }
    const navigate1 = useNavigate();
    const myfun1=()=>{
        navigate1("/eventabout");
    }
    const navigate8 = useNavigate();
    const myfun8=()=>{
        navigate8("/eventcontact");
    }
    return(
        <>
        <div className={styles.homebutton}>
<div className={styles.data}>exclusive events
priceless memories
</div>
<div className={styles.allbtn}>
<button onClick={myfun} className={styles.hbtn}>  <Link to="/eventsignin"> home </Link> </button>
<button onClick={myfun1} className={styles.hbtn}> <Link to="/eventabout"> about </Link></button>
<button onClick={myfun8} className={styles.hbtn}><Link to="/eventabout"> contact </Link></button>
</div>
</div>
</>
)}
export default Headers