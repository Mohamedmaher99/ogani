import { useState,useEffect,useContext } from "react";
import { NavLink } from "react-router";
import { apiValue } from "../Data/AllData";
function Proudcts() {
    const {allimages}=useContext(apiValue)
    return (
        <div className="proudcts my-16">
            <div className="container">
                <div className="row">
                    {/*top*/}
                    <div className="col-md-12 flex items-center topp mt-5">
                        {/*sort by*/}
                        <div className="sotr-by">
                            {/*sort text*/}
                            <span className="mr-3">sort by</span>
                            {/*selector*/}
                            <select className="selector-itmr" name="selectitm" id="">
                                <option value="">defult</option>
                                <option value="">price</option>
                                <option value="">size</option>
                            </select>
                        </div>
                        {/*found*/}
                        <div className="found flex  items-center justify-center m-auto">
                            <span className="mr-2">
                                16
                            </span>
                            <h6>
                                Products found
                            </h6>
                        </div>
                        {/*icons*/}
                        <div className="iconss">
                            <i className="fa-solid fa-table-cells gridd"></i>
                            <i className="fa-solid fa-list ml-3 listt"></i>
                        </div>
                    </div>
                    {allimages.map((itmm) => {
                        return (
                            <div className=" col-md-6 col-lg-4 text-center shop-img mt-5">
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
                        )
                    })}
                </div>
            </div>

        </div>
    )
}
export default Proudcts;