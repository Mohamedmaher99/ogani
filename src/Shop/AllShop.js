import NavBar from "../Layout/NavBar";
import SubNav from "../Layout/SubNav";
import Menu from "../Layout/Menu";
import Header from "../Layout/Header";
import SideBar from "./SideBar";
import SaleOff from "./SaleOff";
import Proudcts from "./Proudcts";
import Footer from "../Layout/Footer";
function AllShop() {
    return (
        <div>
            <NavBar />
            <SubNav />
            <Menu />
            <Header />
            <div>
                <div className="container">
                    <div className="row">
                        <div className="col-lg-3 col-md-5">
                            <SideBar />
                        </div>
                        <div className="col-lg-9 col-md-7">
                             <SaleOff />
                             <Proudcts/>
                        </div>
                    </div>
                </div>
            </div>
            <Footer/>
        </div>
    )
}
export default AllShop;