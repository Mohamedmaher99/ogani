import NavBar from "../Layout/NavBar";
import SubNav from "../Layout/SubNav";
import Header from "../Layout/Header";
import Menu from "../Layout/Menu";
import MainContact from "./MainContact";
import Message from "./Message";
function AllContact(){
    return(
        <div>
            <NavBar/>
            <SubNav/>
            <Menu/>
            <Header/>
            <MainContact/>
            <Message/>
        </div>
    )
}
export default AllContact;