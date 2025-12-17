import NavBar from "../../Layout/NavBar";
import SubNav from "../../Layout/SubNav";
import Menu from "../../Layout/Menu";
import Header from "../../Layout/Header";
import MainCart from "./MainCart";
import Footer from "../../Layout/Footer";
function AllShopinCart(){
    return(
        <div>
            <NavBar/>
            <SubNav/>
            <Menu/>
            <Header/>
            <MainCart/>
            <Footer/>
        </div>
    )
}
export default AllShopinCart;