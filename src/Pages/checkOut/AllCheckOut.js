import NavBar from "../../Layout/NavBar";
import SubNav from "../../Layout/SubNav";
import Menu from "../../Layout/Menu";
import Header from "../../Layout/Header"
import ClickHere from "./ClickHere";
import Billing from "./Billing";
import Footer from "../../Layout/Footer";
function AllCheckOut() {
    return (
        <div>
            <NavBar />
            <SubNav />
            <Menu />
            <Header />
            <ClickHere/>
            <Billing/>
            <Footer/>
        </div>
    )
}
export default AllCheckOut;