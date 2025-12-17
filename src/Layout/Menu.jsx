import { useContext, useState } from "react";
import { apiValue } from "../Data/AllData";
import { NavLink } from "react-router";
function Menu() {
    const { menu } = useContext(apiValue)
    const [pages, setPages] = useState(false)
    return (
        <div className={`menu ${menu ? "d-block" : "d-none"} px-2 py-5`}>
            <div className="container">
                <div className="row">
                    {/*logo*/}
                    <div className="col-12 menu-logo">
                        <div>
                            <img src="\assest\img\logo.png" alt="" />
                        </div>
                    </div>

                    {/*cart*/}
                    <div className="col-12 menu-cart my-4 flex">
                        <ul className="flex">
                            {/*heart*/}
                            <li >
                                <NavLink to="">
                                    <i className="fa fa-heart" ></i>
                                    <span className="num-heart text-center ">1</span>
                                </NavLink>
                            </li>
                            {/*shopping cart*/}
                            <li className="mx-4">
                                <NavLink to="">
                                    <i className="fa fa-shopping-cart" ></i>
                                    <span className="num-cart text-center">3</span>
                                </NavLink>
                            </li>
                        </ul>
                        {/*items*/}
                        <div className="items flex ml-3  items-center">
                            <span>item:  </span>
                            <h3>$150.00</h3>
                        </div>

                    </div>

                    {/*pages*/}
                    <div className="col-md-12 menu-pages">
                        <ul type="none">
                            {/*home*/}
                            <li >
                                <NavLink to="/">Home</NavLink>
                            </li>
                            <hr />
                            {/*shope*/}
                            <li>
                                <NavLink to="/shop">Shop</NavLink>
                            </li>
                            <hr />
                            {/*pages*/}
                            <li onClick={() => { setPages(!pages) }}>
                                <NavLink className="flex items-center" to="">Pages <i className="fa-solid fa-angle-down   ml-2"></i>
                                </NavLink>
                                <div className={`${pages ? "d-block" : "d-none"}`}>
                                    <hr />
                                    <NavLink to="/shopdetails">shop details</NavLink>
                                    <br />
                                    <hr />
                                    <NavLink to="/shopingcart">shoping cart</NavLink>
                                    <br />
                                    <hr />
                                    <NavLink to="/checkout">check out</NavLink>
                                    <br></br>
                                    <hr />
                                    <NavLink to="/blogdeatiles">blog details</NavLink>
                                </div>
                            </li>
                            <hr />
                            {/*blog*/}
                            <li>
                                <NavLink to="/blog">blog</NavLink>
                            </li>
                            <hr />
                            {/*contact*/}
                            <li>
                                <NavLink to="/contact">Contact</NavLink>
                            </li>
                            <hr />
                        </ul>
                    </div>

                    {/*social*/}
                    <div className="col-md-12 menu-social my-3">
                        <ul className="flex">
                            <li><NavLink to=""> <i className="fa-brands fa-facebook"></i></NavLink></li>
                            <li className="mx-4"><NavLink to=""><i className="fa-brands fa-twitter"></i></NavLink></li>
                            <li><NavLink to=""><i className="fa-brands fa-linkedin"></i></NavLink></li>
                        </ul>
                    </div>
                </div>
            </div>

        </div>
    )
}
export default Menu;