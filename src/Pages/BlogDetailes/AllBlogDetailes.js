import NavBar from "../../Layout/NavBar";
import SubNav from "../../Layout/SubNav";
import Menu from "../../Layout/Menu";
import BlogDetaHeader from "./BlogDetaHeader"; 
import MainBlog from "./MainBlog";
import MyLike from "./MyLike";
import Footer from "../../Layout/Footer";
function AllBlogDeteailes(){
    return(
        <div>
            <NavBar/>
            <SubNav/>
            <Menu/>
            <BlogDetaHeader/>
            <MainBlog/>
            <MyLike/>
            <Footer/>
        </div>
    )
}
export default AllBlogDeteailes;