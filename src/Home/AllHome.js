import NavBar from "../Layout/NavBar";
import SubNav from "../Layout/SubNav";
import Menu from "../Layout/Menu";
import HomeSlide from "./HomSlide";
import Featured from "./Featured";
import OffersHome from "./OffersHome";
import AllProudcts from "./AllProudcts";
import TheBlog from "./TheBlog";
import Footer from "../Layout/Footer";
function AllHome(){
    return(
        <div>
            <NavBar></NavBar>
            <SubNav></SubNav>
            <Menu/>
            <HomeSlide/>
            <Featured/>
            <OffersHome/>
            <AllProudcts/>
            <TheBlog/>
            <Footer/>
        </div>
    )
}
export default AllHome;