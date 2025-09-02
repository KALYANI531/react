import styles from './mainpage.module.css'
import eventImage from './eventimg4.jpeg';
import { Link,Outlet,useNavigate } from 'react-router-dom';

const Eventhomedata =()=>{
    const navigate = useNavigate();
    const myfun=()=>{
        navigate("/eventsignin");
    }
    return(
        <>
       {/* <div className={styles.homebutton}>
        <div className={styles.data}>exclusive events
            priceless memories
        </div>
        <div className={styles.allbtn}>
        <button onClick={myfun} className={styles.hbtn}>  <Link to="/homebutton"> home </Link> </button>
            <button className={styles.hbtn}>about</button>
            <button className={styles.hbtn}>contact</button>
        </div>
       </div> */}
       <div class={styles.homeimage}>
    <img className={styles.image} src={eventImage} alt="Event"  />
    {/* <button className={styles.morebtn}>more info</button> */}
</div>
<div className={styles.nextpage}>
    <div className={styles.oneside}>
        <div className={styles.img1}></div>
        <div className={styles.img2}></div>
        <div className={styles.img3}></div>
        </div>
        <div className={styles.middel}>
            <div className={styles.one}>
                <h1>services</h1>
                <div>They cater to a wide range of events, including corporate events<br/>, weddings, and social gatherings, as mentioned on thei</div>
            </div>
            <div className={styles.two}>
                <div className={styles.two1}></div>
            </div>
            <div className={styles.three}>
          <h1> Personalized Approach:</h1>
           <div> They work with clients to understand their specific<br/>needs and preferences, ensuring that each event is tailored to <br /> their unique vision.</div>
            </div>
        </div>
        <div className={styles.otherside}>
        <div className={styles.img4}></div>
        <div className={styles.img5}></div>
        <div className={styles.img6}></div>
        </div>

    
</div>
<div className={styles.lastpage}>
    <div className={styles.events}>all types of events are  available so book the event and don't waste your time and money!</div>
    <div className={styles.alltype}>
    <div className={styles.eventimg1}></div>
    <div className={styles.eventimg2}></div>
    <div className={styles.eventimg3}></div>
    </div>
    <div className={styles.alltypes}>
    <div className={styles.eventimg4}></div>
    <div className={styles.eventimg5}></div>
    <div className={styles.eventimg6}></div>
   </div>
   <div> <button className={styles.moreinfo} onClick={myfun}> <Link to="/eventsigngin">get started</Link></button></div>
</div>

        </>
    )
}
export default Eventhomedata