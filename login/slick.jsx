import React from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import "./slick.css"
const Slick =()=>{
    const settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
      };
    return(
        <Slider {...settings}>
            <div>
                <div><img src="image 3.jpg" alt="" className="myimg" /></div>
            </div>
            <div>
                <div><img src="image 4.jpeg" alt=""  className="myimg" /></div>
            </div>
            <div>
                <div><img src="image 6.jpeg" alt=""  className="myimg" /></div>
            </div>
            <div>
                <div><img src="image 6.jpeg" alt=""  className="myimg" /></div>
            </div>
            <div>
                <div><img src="image 6.jpeg" alt=""  className="myimg" /></div>
            </div>
            <div>
                <div><img src="image 6.jpeg" alt=""  className="myimg" /></div>
            </div>
            <div>
                <div><img src="image 6.jpeg" alt=""  className="myimg" /></div>
            </div>
            
            
            

        </Slider>
    )
}
export default Slick