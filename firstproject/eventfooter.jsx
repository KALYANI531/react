import styles from './mainpage.module.css'
import { Link } from 'react-router-dom'
const Footer =()=>{
    return(
        <div className={styles.foot}>
<div className={styles.foot1}>
   <div><Link to="/homebtn">home</Link></div>
   <div><Link to="/eventabout">aboupage</Link></div>
   <div><Link to="/eventcontact">contact page</Link></div>
</div>
      <div className={styles.foot2} >
        "Bk evnet management"

      </div>
      <div className={styles.foot3}>
        bese kalyani,<br/>
        adress:1-101,mainroad,mandapeta
      </div>

</div>
        
    )
}
export default Footer