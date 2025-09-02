import React from "react"
import styles from "./mainpage.module.css"
import { Link,useNavigate } from "react-router-dom"
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import myimg1 from "./eventimg35.png" 
import myimg2 from "./eventimg36.avif"
import myimg3 from "./eventimg37.webp"
import myimg4 from "./eventimg38.webp"
import myimg5 from "./eventimg47.jpeg" 
import myimg6 from "./eventimg44.jpg"
import myimg7 from "./eventimg45.webp"
import myimg8 from "./eventimg46.png"
import myimg9 from "./eventimg50.webp" 
import myimg10 from "./eventimg51.jpg"
import myimg11 from "./eventimg52.jpg"
import myimg12 from "./eventimg53.jpg"   
import myimg13 from "./eventimg59.jpg" 
import myimg14 from "./eventimg57.jpg"
import myimg15 from "./eventimg58.jpg"
import myimg16 from "./eventimg64.jpg" 
import myimg17 from "./eventimg65.jpg" 
import myimg18 from "./eventimg66.webp"
import myimg19 from "./eventimg67.jpg"
import myimg20 from "./eventimg68.jpg" 
import myimg21 from "./eventimg72.jpg" 
import myimg22 from "./eventimg73.jpg"
import myimg23 from "./eventimg74.jpg"
import myimg24 from "./eventimg75.jpg" 

const Eventabout=()=>{
     const navigate7 = useNavigate();
        const myfun7=()=>{
            navigate7("/eventoverview ");
        }
    const settings = {
        dots: true,
        infinite: true,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        speed: 2000,
        autoplaySpeed: 2000,
        cssEase: "linear"
      };
    return(
        <>
        <div className={styles.tarditionalm}>
            <div className={styles.tarditionalmdt}>  full details for  destination marriage events</div>
            <div className={styles.slidert}>
            <Slider {...settings}>
            <div>
                <div><img src={myimg1} alt="" className={styles.slidert1}/></div>
            </div>
            <div>
                <div><img src={myimg2} alt=""  className={styles.slidert1} /></div>
            </div>
            <div>
                <div><img src={myimg3} alt=""  className={styles.slidert1} /></div>
            </div>
            <div>
                <div><img src={myimg4} alt=""  className={styles.slidert1} /></div>
            </div>
                </Slider>
            </div>
            <div className={styles.dimg}>
                <div onClick={myfun7} className={styles.dimg1}><Link to="/eventoverview"></Link></div>
                <div onClick={myfun7} className={styles.dimg2}><Link to="/eventoverview"></Link></div>
                <div onClick={myfun7} className={styles.dimg3}><Link to="/eventoverview"></Link></div>
            </div>

        </div>
        <div className={styles.tarditionalm}>
            <div className={styles.tarditionalmdt}>  full details for  taditional marriage events</div>
            <div className={styles.slidert}>
            <Slider {...settings}>
            <div>
                <div><img src={myimg5} alt="" className={styles.slidert1}/></div>
            </div>
            <div>
                <div><img src={myimg6} alt=""  className={styles.slidert1} /></div>
            </div>
            <div>
                <div><img src={myimg7} alt=""  className={styles.slidert1} /></div>
            </div>
            <div>
                <div><img src={myimg8} alt=""  className={styles.slidert1} /></div>
            </div>
                </Slider>
            </div>
            <div className={styles.timg}>
                <div onClick={myfun7} className={styles.timg1}><Link to="/eventoverview"></Link></div>
                <div onClick={myfun7} className={styles.timg2}><Link to="/eventoverview"></Link></div>
                <div onClick={myfun7} className={styles.timg3}><Link to="/eventoverview"></Link></div>
            </div>

        </div>
        <div className={styles.tarditionalm}>
            <div className={styles.tarditionalmdt}>  full details for  christian marriage events</div>
            <div className={styles.slidert}>
            <Slider {...settings}>
            <div>
                <div><img src={myimg9} alt="" className={styles.slidert1}/></div>
            </div>
            <div>
                <div><img src={myimg10} alt=""  className={styles.slidert1} /></div>
            </div>
            <div>
                <div><img src={myimg11} alt=""  className={styles.slidert1} /></div>
            </div>
            <div>
                <div><img src={myimg12} alt=""  className={styles.slidert1} /></div>
            </div>
                </Slider>
            </div>
            <div className={styles.cimg}>
                <div onClick={myfun7} className={styles.cimg1}><Link to="/eventoverview"></Link></div>
                <div onClick={myfun7} className={styles.cimg2}><Link to="/eventoverview"></Link></div>
                <div onClick={myfun7} className={styles.cimg3}><Link to="/eventoverview"></Link></div>
            </div>

        </div>
        <div className={styles.tarditionalm}>
            <div className={styles.tarditionalmdt}>  full details for  birthday party events</div>
            <div className={styles.slidert}>
            <Slider {...settings}>
            <div>
                <div><img src={myimg13} alt="" className={styles.slidert1}/></div>
            </div>
            <div>
                <div><img src={myimg14} alt=""  className={styles.slidert1} /></div>
            </div>
            <div>
                <div><img src={myimg15} alt=""  className={styles.slidert1} /></div>
            </div>
            <div>
                <div><img src={myimg16} alt=""  className={styles.slidert1} /></div>
            </div>
                </Slider>
            </div>
            <div className={styles.brimg}>
                <div onClick={myfun7} className={styles.brimg1}><Link to="/eventoverview"></Link></div>
                <div onClick={myfun7} className={styles.brimg2}><Link to="/eventoverview"></Link></div>
                <div onClick={myfun7} className={styles.brimg3}><Link to="/eventoverview"></Link></div>
            </div>

        </div>
        <div className={styles.tarditionalm}>
            <div className={styles.tarditionalmdt}>  full details for  house opening
                 events</div>
            <div className={styles.slidert}>
            <Slider {...settings}>
            <div>
                <div><img src={myimg17} alt="" className={styles.slidert1}/></div>
            </div>
            <div>
                <div><img src={myimg18} alt=""  className={styles.slidert1} /></div>
            </div>
            <div>
                <div><img src={myimg19} alt=""  className={styles.slidert1} /></div>
            </div>
            <div>
                <div><img src={myimg20} alt=""  className={styles.slidert1} /></div>
            </div>
                </Slider>
            </div>
            <div className={styles.hoimg}>
                <div onClick={myfun7}className={styles.hoimg1}><Link to="/eventoverview"></Link></div>
                <div onClick={myfun7} className={styles.hoimg2}><Link to="/eventoverview"></Link></div>
                <div onClick={myfun7} className={styles.hoimg3}><Link to="/eventoverview"></Link></div>
            </div>

        </div>
        <div className={styles.tarditionalm}>
            <div className={styles.tarditionalmdt}>  full details for  half saree events</div>
            <div className={styles.slidert}>
            <Slider {...settings}>
            <div>
                <div><img src={myimg21} alt="" className={styles.slidert1}/></div>
            </div>
            <div>
                <div><img src={myimg22} alt=""  className={styles.slidert1} /></div>
            </div>
            <div>
                <div><img src={myimg23} alt=""  className={styles.slidert1} /></div>
            </div>
            <div>
                <div><img src={myimg24} alt=""  className={styles.slidert1} /></div>
            </div>
                </Slider>
            </div>
            <div className={styles.haimg}>
                <div onClick={myfun7} className={styles.haimg1}><Link to="/eventoverview"></Link></div>
                <div onClick={myfun7} className={styles.haimg2}><Link to="/eventoverview"></Link></div>
                <div onClick={myfun7} className={styles.haimg3}><Link to="/eventoverview"></Link></div>
            </div>

        </div>
       <div onClick={myfun7} className={styles.nextbtn}> <button className={styles.get}><Link to="/eventoverview"> more info</Link>
       

        </button></div>
        </>
    )
}
export default Eventabout