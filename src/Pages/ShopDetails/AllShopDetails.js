import NavBar from "../../Layout/NavBar";
import SubNav from "../../Layout/SubNav";
import Menu from "../../Layout/Menu";
import Header from "../../Layout/Header";
import Main from "./Main";
import ProductInfo from "./ProductInfo";
import RelatPro from "./RelatePro";
import Footer from "../../Layout/Footer";
function AllShopDetails(){
    return(
        <div>
            <NavBar/>
            <SubNav/>
            <Menu/>
            <Header/>
            <Main/>
            <ProductInfo/>
            <RelatPro/>
            <Footer/>
        </div>
    )
}
export default AllShopDetails;