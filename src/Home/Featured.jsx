import { useState, useEffect } from "react";
import { useContext } from "react";
import { NavLink } from "react-router";
import { apiValue } from "../Data/AllData";
function Featured() {
    const {allimages}=useContext(apiValue)
    const [img, setimg] = useState([]);
    const [type, setType] = useState("all");
    const [animate, setAnimate] = useState(true);
    const [showIcon, setShowIcon] = useState(false);
    const [showindex, setIndex] = useState("");

    {/*to store img type in type*/}
    const handletype = (typp) => {
        setType(typp);
        setAnimate(false)
        const anim = requestAnimationFrame(() => {
            setAnimate(true);
        });
    }

    {/*mouse enter*/}
    const showItem = (i) => {
        setShowIcon(true);
        setIndex(i)
    }

    {/*mouse leave*/}
    const hideItem = (id) => {
        setShowIcon(false);
        setIndex(id);
    }
    return (
        <div className="Featured-section  my-10">
            <div className="container">
                <div className="row flex justify-center">
                    {/*title*/}
                    <div className="col-m-12 mb-5 ">
                        <h2 className="tilte-section">Featured Product</h2>
                        <hr className="mt-2 hr-title m-auto" />
                    </div>
                    {/*featured buttons*/}
                    <div className="col-md-12 featu-button mb-10 ">
                        <ul className="flex justify-evenly w-[500px] m-auto">
                            <li className={`${type == "all" ? "active" : ""}`} onClick={() => handletype("all")}>all</li>
                            <li className={`${type == "oranges" ? "active" : ""}`} onClick={() => handletype("oranges")}>Oranges</li>
                            <li className={`${type == "freshmeat" ? "active" : ""}`} onClick={() => handletype("freshmeat")}> Fresh Meat</li>
                            <li className={`${type == "vegetabels" ? "active" : ""}`} onClick={() => handletype("vegetabels")}>Vegetables</li>
                            <li className={`${type == "fastfood" ? "active" : ""}`} onClick={() => handletype("fastfood")}> Fastfood</li>
                        </ul>
                    </div>

                    {/*featured image*/}
                    {allimages.map((itm,index) => {
                        return type == "all" && itm.id<="7" ? (
                            <div onMouseLeave={() => hideItem(index)} onMouseEnter={() => showItem(index)} className={`col-lg-3 col-md-4 mb-5 text-center  feat-img ${animate ? "animate__bounceOut" : ""} `}>
                                {/*image content*/}
                                <div className="img-content ">
                                    {/*image*/}
                                    <img className="w-[100%]" src={itm.src}></img>
                                     {/*icons*/}
                                    <div key={index} className={`common-icon flex justify-center items-center ${showIcon && showindex == index ? "block" : "hidden"} text-center`}>
                                        <div className="icon-style flex justify-center items-center">
                                            <i className="fa fa-heart i-style"></i>
                                        </div>
                                        <div className="icon-style flex justify-center items-center mx-3 ">
                                            <i className="fa fa-share i-style"></i>
                                        </div>
                                        <div className="icon-style flex justify-center items-center">
                                            <i className="fa fa-cart-shopping i-style"></i>
                                        </div>
                                    </div>
                                </div>
                                {/*text content*/}
                                <div className="mt-3">
                                    <h6 className="mt-3 mb-2"><NavLink to="">Crab Pool Security</NavLink></h6>
                                    <h5>$30.00</h5>
                                </div>
                            </div> 
                           ) : type == itm.tpe && itm.id<="7" ? (
                            <div onMouseLeave={() => hideItem(index)} onMouseEnter={() => showItem(index)} className={`col-lg-3 col-md-4 text-center mb-5 feat-img ${animate ? "animate__bounceOut" : ""} `}>
                                {/*image content*/}
                                <div className="img-content ">

                                     {/*image*/}
                                    <img className="w-[100%]" src={itm.src}></img>

                                     {/*icons*/}
                                    <div key={index} className={`common-icon flex justify-center items-center ${showIcon && showindex == index ? "block" : "hidden"} text-center`}>
                                        <div className="icon-style flex justify-center items-center">
                                            <i className="fa fa-heart i-style"></i>
                                        </div>
                                        <div className="icon-style flex justify-center items-center mx-3 ">
                                            <i className="fa fa-share i-style"></i>
                                        </div>
                                        <div className="icon-style flex justify-center items-center">
                                            <i className="fa fa-cart-shopping i-style"></i>
                                        </div>
                                    </div>

                                </div>
                                
                                {/*text content*/}
                                <div className="mt-3">
                                    <h6 className="mb-2"><NavLink to="">Crab Pool Security</NavLink></h6>
                                    <h5>$30.00</h5>
                                </div>
                            </div>
                        ) : null;
                    })}

                </div>
            </div>

        </div>
    )
}
export default Featured;