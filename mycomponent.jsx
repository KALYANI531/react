import React from "react";
import styles from './mycomponent.module.css';
function Mini(){
  return(
     <div>
    <h1 style={{color : "red",backgroundColor: "black"}}>hello moto</h1>
    <h1 className={styles.mca}> hello react</h1>
     </div> 
)
}
export default Mini; 