import NavBar from "../Layout/NavBar";
import SubNav from "../Layout/SubNav";
import Header from "../Layout/Header";
import Menu from "../Layout/Menu";
import MainBlog from "./MainBlog";
import Footer from "../Layout/Footer";
function AllBlog(){
    return (
        <div>
            <NavBar/>
            <SubNav/>
            <Menu/>
            <Header/>
            <MainBlog/>
            <Footer/>
        </div>
    )
}
export default AllBlog;