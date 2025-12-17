import { NavLink } from "react-router";
import { useLocation } from "react-router";
function HomeHeader() {
    const {pathname}=useLocation();
    return (
        <div className={`homeHeader flex items-center px-16 ${pathname==="/" ?"block":"hidden"}`}>
            <div className="container">
                <div className="row">
                    <div className="col-md-12">
                        {/*FRUIT FRESH*/}
                        <span className="fruit-txt">FRUIT FRESH</span>
                        {/*Vegetable*/}
                        <h2>Vegetable <br />100% Organic</h2>
                        {/*description*/}
                        <p className="mt-3 mb-7">Free Pickup and Delivery Available</p>
                        {/*shop button*/}
                        <NavLink className="py-2 px-7" to="">shop now</NavLink>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default HomeHeader;
