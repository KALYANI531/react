import React from "react";
import styles from "./mainpage.module.css"
import { Link,useNavigate} from "react-router-dom";
const Homebtn=()=>{
    const navigate2 = useNavigate();
    const myfun2=()=>{
        navigate2("/eventabout");
    }
 
    return(
        <>
        <div className={styles.firstpage}>
        <div className={styles.marriagedata}>Marraige events</div>
        <div className={styles.narriageimg}>
            <div onClick={myfun2} className={styles.mimg1}><Link to="/eventabout"></Link></div>
            <div onClick={myfun2} className={styles.mimg2}> <Link to="/eventabout"></Link></div>
            <div onClick={myfun2}className={styles.mimg3}><Link to="/eventabout"></Link></div>
        </div>
        </div>
        <div className={styles.middlepage}>
        <div className={styles.marriagedata}>birthday party events</div>
        <div className={styles.birthdayimg}>
            <div onClick={myfun2} className={styles.bimg1}><Link to="/eventabout"></Link></div>
            <div onClick={myfun2} className={styles.bimg2}><Link to="/eventabout"></Link></div>
            <div onClick={myfun2} className={styles.bimg3}><Link to="/eventabout"></Link></div>
        </div>
        </div>
        <div className={styles.middlepage1}>
        <div className={styles.marriagedata}>house opening events</div>
        <div className={styles.houseimg}>
            <div onClick={myfun2} className={styles.himg1}><Link to="/eventabout"></Link></div>
            <div onClick={myfun2} className={styles.himg2}><Link to="/eventabout"></Link></div>
            <div onClick={myfun2} className={styles.himg3}><Link to="/eventabout"></Link></div>
        </div>
        </div>
        <div className={styles.middlepage2}>
        <div className={styles.marriagedata}>half saree events</div>
        <div className={styles.sareeimg}>
            <div onClick={myfun2} className={styles.simg1}><Link to="/eventabout"></Link></div>
            <div onClick={myfun2} className={styles.simg2}><Link to="/eventabout"></Link></div>
            <div onClick={myfun2} className={styles.simg3}><Link to="/eventabout"></Link></div>
        </div>
        </div>
        </>
       
        
    )
}
export default Homebtn;