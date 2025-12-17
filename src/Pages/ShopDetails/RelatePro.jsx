import { useState, useEffect, useContext } from "react";
import { NavLink } from "react-router";
import { apiValue } from "../../Data/AllData";
function RelatPro() {
    const { allimages } = useContext(apiValue)
    const [img, setimg] = useState([]);
    useEffect(() => {
        setimg(allimages)
    },[])
    return (
        <div className="relat-pro mb-16">
            <div className="container">
                <div className="row flex justify-center">
                    <div className="col-md-12 text-center mb-4 ">
                        <h2 className="tilte-section">Related Product</h2>
                        <hr className="mt-2 hr-title m-auto" />
                    </div>
                    {allimages.map((itmm) => {
                        return itmm.id<="3"? (
                            <div className=" col-md-6 col-lg-3 text-center shop-img mt-5">
                                {/*image content*/}
                                <div className="img-content ">
                                    {/*image*/}
                                    <img className="w-[100%]" src={itmm.src}></img>
                                    {/*icons*/}
                                    <div className={`common-icon flex justify-center items-center text-center`}>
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
                        ):null
                    })}
                </div>
            </div>

        </div>
    )
}
export default RelatPro;