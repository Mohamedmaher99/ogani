import { NavLink,useLocation } from "react-router";
import { useState,useEffect,useContext } from "react";
import { useSelector, useDispatch } from "react-redux";
import {handlePageName} from "../Features/Header/HeaderSlice";
import { apiValue } from "../Data/AllData";
function NavBar() {
    const {pathname}=useLocation();
    const [pageNamee,setPageName]=useState("");
    const [showpages,setShowPages]=useState(false);
    const {allimages,hidden,sethidden,menu,setMenu}=useContext(apiValue)
    useEffect(()=>{
        switch(pathname){
            case "/":
                setPageName("home")
                sethidden(true)
                setMenu(false)
                break;
            case "/shop":
                setPageName("shop")
                sethidden(false)
                setMenu(false)
                break;
            case "/shopdetails":
                setPageName("shop details")
                sethidden(false)
                setMenu(false)
                break;
            case "/shopingcart":
                setPageName("shoping cart")
                sethidden(false)
                setMenu(false)
                break;
            case "/checkout":
                setPageName("check out")
                sethidden(false)
                setMenu(false)
                break;
            case "/blog":
                setPageName("blog")
                sethidden(false)
                setMenu(false)
                break;
            case "/contact":
                setPageName("contact us")
                sethidden(false)
                setMenu(false)
                break;
            case "/blogdeatiles":
                sethidden(false)
                setMenu(false)
                break;
        }
    },[pathname]);

    const dispatch=useDispatch()
    dispatch(handlePageName({pageNamee}))

    return (
        <div className="Nav p-10">
            <div className="container ">
                <div className="row">
                    {/*logo*/}
                    <div className="col-lg-3 flex justify-between items-center  col-12  logo  ">
                        {/*logo image*/}
                        <div className="flex ">
                            <img src="assest\img\logo.png" alt="logo"></img>
                        </div>
                        {/*bars*/}
                        <div onClick={()=>{
                            setMenu(!menu)
                        }} className="bars hidden">
                            <i className="fa fa-bars bar"></i>
                        </div>
                    </div>
                    {/*pages*/}
                    <div className="col-lg-6  flex items-center pages">
                        <ul className=" flex" type="none">
                            {/*home*/}
                            <li  >
                                <NavLink to="/">Home</NavLink>
                            </li>
                            {/*shop*/}
                            <li>
                                <NavLink to="/shop">Shop</NavLink>
                            </li>
                            {/*pages*/}
                            <li onMouseLeave={()=>setShowPages(false)} onMouseEnter={()=>setShowPages(true)} className="pags">
                                <NavLink to="">Pages</NavLink>
                                <div className={`pages-link ${showpages?"d-block":"d-none"} pl-3 pr-4 py-2`}>
                                    <NavLink to="/shopdetails">shop details</NavLink>
                                    <br />
                                    <NavLink to="/shopingcart">shoping cart</NavLink>
                                    <br />
                                    <NavLink to="/checkout">check out</NavLink>
                                    <br></br>
                                    <NavLink to="/blogdeatiles">blog details</NavLink>
                                </div>
                            </li>
                            {/*blog*/}
                            <li >
                                <NavLink to="/blog">blog</NavLink>
                            </li>
                            {/*contact*/}
                            <li>
                                <NavLink to="/contact">Contact</NavLink>
                            </li>
                        </ul>

                    </div>
                    {/*cart*/}
                    <div className="col-lg-3 flex cart  justify-center">
                        <ul className="flex justify-center items-center " type="none">
                            {/*heart*/}
                            <li>
                                <NavLink to="">
                                    <i className="fa fa-heart" ></i>
                                    <span className="num-heart text-center ">1</span>
                                </NavLink>
                            </li>
                            {/*shopping cart*/}
                            <li>
                                <NavLink to="">
                                    <i className="fa fa-shopping-cart" ></i>
                                    <span className="num-cart text-center">3</span>
                                </NavLink>
                            </li>
                        </ul>

                        {/*items*/}
                        <div className="items flex  items-center">
                            <span>item:  </span>
                            <h3>$150.00</h3>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default NavBar;