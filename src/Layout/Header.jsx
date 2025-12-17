import { NavLink } from "react-router";
import { useSelector, useDispatch } from "react-redux";
import {handlePageName} from "../Features/Header/HeaderSlice";
function Header() {
    const namePage = useSelector((i) => {
        return i.pagName.pageName;
    })
    return (
        <header className="all-header flex justify-center mb-16 items-center">
            <div className="container">
                <div className="row">
                    {/*name page*/}
                    <div className="col-md-12 tilte flex justify-center items-center ">
                        <h2>{namePage}</h2>
                    </div>
                    {/*home and name pang*/}
                    <div className="col-md-12 sub-title hom-pag flex justify-center items-center">
                        <NavLink className="flex " to="/">Home</NavLink>
                        <span className="ml-4">{namePage}</span>
                    </div>
                </div>
            </div>
        </header>
    )
}
export default Header;