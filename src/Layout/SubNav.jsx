import HomeHeader from "../Home/HomeHeader";
import { useState, useEffect } from "react";
import { NavLink } from "react-router";
import { useContext } from "react";
import { apiValue } from "../Data/AllData";

function SubNav() {
    const {allimages,hidden,sethidden}=useContext(apiValue)
    const showmenu = () => {
        sethidden(!hidden);
    }
    console.log(hidden);
    return (
        <div className="sub-nav  px-10 mb-10">
            <div className="container ">
                <div className="row">
                    {/*all departmeants*/}
                    <div className="col-lg-3 tilte ">
                        <div onClick={showmenu} className="flex items-center content px-4 h-[50px] ">
                            <i className="fa fa-bars barss"></i>
                            <h2 className="mx-4">All departments</h2>
                            <i className="fas fa-angle-down down"></i>
                        </div>
                        {/*menu departments*/}
                        <div className={`${hidden? "h-[480px] overflow-visible" : "h-[0px] overflow-hidden"}  menuu`}>
                            <ul className="py-3 px-4" >
                                <li><NavLink to="">fresh meat</NavLink></li>
                                <li><NavLink to="">vegetables</NavLink></li>
                                <li><NavLink to="">friut & nut gift</NavLink></li>
                                <li><NavLink to="">fresh berries</NavLink></li>
                                <li><NavLink to="">ocean foods</NavLink></li>
                                <li><NavLink to="">fast food</NavLink></li>
                                <li><NavLink to="">fresh onin</NavLink></li>
                                <li><NavLink to="">crisps</NavLink></li>
                                <li><NavLink to="">oatmeal</NavLink></li>
                            </ul>
                        </div>
                    </div>
                    {/*search*/}
                    <div className="col-lg-9 ">
                        {/*form and phone*/}
                        <div className="flex search-phone">
                            {/*search form*/}
                            <form className="search flex items-center mr-4 px-4 h-[50px] w-[570px] ">
                                {/*All Categories*/}
                                <div className="flex items-center all-categ">
                                    <h2 className="mr-4">All Categories</h2>
                                    <i className="fas fa-angle-down angle-down"></i>
                                </div>
                                {/*line*/}
                                <div className="line text-center mx-3">
                                </div>
                                {/*input text*/}
                                <input type="text" placeholder="What Do You Need?"></input>
                                {/*search buuton*/}
                                <button className="search-buton main-button px-4" type="sumbit">Search</button>

                            </form>
                            {/*phone*/}
                            <div className="phone flex ml-4">
                                <div className="phone-icon flex justify-center items-center">
                                    <i className="fa fa-phone"></i>
                                </div>
                                <div className="phone-number ml-3">
                                    <h2>+65 11.188.888</h2>
                                    <span>support 24/7 time</span>
                                </div>
                            </div>
                        </div>
                        <div className="w-[98%] headerr mt-4">
                            <HomeHeader />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default SubNav;