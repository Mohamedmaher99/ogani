import { NavLink } from "react-router";
function MainBlog() {
    return (
        <main className="main-blog the-blog mb-10">
            <div className="container">
                <div className="row">
                    <div className="col-md-5 col-lg-4 side-left">
                        {/*search*/}
                        <div>
                            <input type="text" name="search" id="" placeholder="search..." />
                        </div>
                        {/*Categories*/}
                        <div className="Cate my-5">
                            <h3>Categories</h3>
                            <ul className="mt-3">
                                <li><NavLink to="">all</NavLink></li>
                                <li><NavLink to="">beatuy(20)</NavLink></li>
                                <li><NavLink to="">food(5)</NavLink></li>
                                <li><NavLink to="">life style(8)</NavLink></li>
                                <li><NavLink to="">ttravel(10)</NavLink></li>
                            </ul>
                        </div>
                        {/*Recent News*/}
                        <div className="Recen">
                            <h3>Recent News</h3>
                            <div className="mt-3">
                                <div className="flex">
                                    <img src="assest\img\blog\sidebar\sr-1.jpg" alt="" />
                                    <div className="ml-3">
                                        <h4>09 Kinds Of Vegetables <br /> Protect The Liver</h4>
                                        <span className="mt-3">MAR 05, 2019</span>
                                    </div>
                                </div>
                            </div>
                            <div className="mt-3">
                                <div className="flex">
                                    <img src="assest\img\blog\sidebar\sr-2.jpg" alt="" />
                                    <div className="ml-3">
                                        <h4>09 Kinds Of Vegetables <br /> Protect The Liver</h4>
                                        <span className="mt-3">MAR 05, 2019</span>
                                    </div>
                                </div>
                            </div>
                            <div className="mt-3">
                                <div className="flex">
                                    <img src="assest\img\blog\sidebar\sr-3.jpg" alt="" />
                                    <div className="ml-3">
                                        <h4>09 Kinds Of Vegetables <br /> Protect The Liver</h4>
                                        <span className="mt-3">MAR 05, 2019</span>
                                    </div>
                                </div>
                            </div>

                        </div>
                        {/*Search By*/}
                        <div className="SearchBy my-5">
                            <h3>Search By</h3>
                            <div>
                                <button>apple</button>
                                <button>beatuy</button>
                                <button>vegetbels</button>
                                <button>fruit</button>
                                <button>healthyfood</button>
                                <button>lifestyle</button>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-8 col-md-7 side-right">
                        <div className="row">
                            {/*blog 1*/}
                            <div className="col-md-6 mb-4">
                                {/*blog image*/}
                                <div className="w-[100%]">
                                    <img className="w-[100%]" src="assest\img\blog\blog-1.jpg" alt="" />
                                </div>
                                {/*blog content*/}
                                <div className="mt-4">
                                    {/*icons*/}
                                    <ul className="flex">
                                        <li className="mr-3">
                                            <i className="fa-solid fa-calendar"></i>
                                            May 4,2019
                                        </li>
                                        <li>
                                            <i className="fa-solid fa-comment"></i>
                                            5
                                        </li>
                                    </ul>
                                    {/*title*/}
                                    <h5 className="my-4"><NavLink to="">Cooking tips make cooking simple</NavLink></h5>
                                    <p>Sed quia non numquam modi tempora indunt ut labore et dolore magnam aliquam quaerat</p>
                                </div>
                                {/*read more*/}
                                <div className="my-2">
                                    <button className="read_more px-4 flex items-center ">read more <i className="fa-solid fa-arrow-right ml-3"></i> </button>
                                </div>
                            </div>
                            {/*blog 2*/}
                            <div className="col-md-6 mb-4">
                                {/*blog image*/}
                                <div className="w-[100%]">
                                    <img className="w-[100%]" src="assest\img\blog\blog-2.jpg" alt="" />
                                </div>
                                {/*blog content*/}
                                <div className="mt-4">
                                    {/*icons*/}
                                    <ul className="flex">
                                        <li className="mr-3">
                                            <i className="fa-solid fa-calendar"></i>
                                            May 4,2019
                                        </li>
                                        <li>
                                            <i className="fa-solid fa-comment"></i>
                                            5
                                        </li>
                                    </ul>
                                    {/*title*/}
                                    <h5 className="my-4"><NavLink to="">6 ways to prepare breakfast for 30</NavLink></h5>
                                    <p>Sed quia non numquam modi tempora indunt ut labore et dolore magnam aliquam quaerat</p>
                                </div>
                                {/*read more*/}
                                <div className="my-2">
                                    <button className="read_more px-4 flex items-center ">read more <i className="fa-solid fa-arrow-right ml-3"></i> </button>
                                </div>
                            </div>
                            {/*blog 3*/}
                            <div className="col-md-6 mb-4">
                                {/*blog image*/}
                                <div className="w-[100%]">
                                    <img className="w-[100%]" src="assest\img\blog\blog-3.jpg" alt="" />
                                </div>
                                {/*blog content*/}
                                <div className="mt-4">
                                    {/*icons*/}
                                    <ul className="flex">
                                        <li className="mr-3">
                                            <i className="fa-solid fa-calendar"></i>
                                            May 4,2019
                                        </li>
                                        <li>
                                            <i className="fa-solid fa-comment"></i>
                                            5
                                        </li>
                                    </ul>
                                    {/*title*/}
                                    <h5 className="my-4"><NavLink to="">Visit the clean farm in the US</NavLink></h5>
                                    <p>Sed quia non numquam modi tempora indunt ut labore et dolore magnam aliquam quaerat</p>
                                </div>
                                {/*read more*/}
                                <div className="my-2">
                                    <button className="read_more px-4 flex items-center ">read more <i className="fa-solid fa-arrow-right ml-3"></i> </button>
                                </div>
                            </div>
                            {/*blog 4*/}
                            <div className="col-md-6 mb-4">
                                {/*blog image*/}
                                <div className="w-[100%]">
                                    <img className="w-[100%]" src="assest\img\blog\blog-4.jpg" alt="" />
                                </div>
                                {/*blog content*/}
                                <div className="mt-4">
                                    {/*icons*/}
                                    <ul className="flex">
                                        <li className="mr-3">
                                            <i className="fa-solid fa-calendar"></i>
                                            May 4,2019
                                        </li>
                                        <li>
                                            <i className="fa-solid fa-comment"></i>
                                            5
                                        </li>
                                    </ul>
                                    {/*title*/}
                                    <h5 className="my-4"><NavLink to="">Cooking tips make cooking simple</NavLink></h5>
                                    <p>Sed quia non numquam modi tempora indunt ut labore et dolore magnam aliquam quaerat</p>
                                </div>
                                {/*read more*/}
                                <div className="my-2">
                                    <button className="read_more px-4 flex items-center ">read more <i className="fa-solid fa-arrow-right ml-3"></i> </button>
                                </div>
                            </div>
                            {/*blog 5*/}
                            <div className="col-md-6 mb-4">
                                {/*blog image*/}
                                <div className="w-[100%]">
                                    <img className="w-[100%]" src="assest\img\blog\blog-5.jpg" alt="" />
                                </div>
                                {/*blog content*/}
                                <div className="mt-4">
                                    {/*icons*/}
                                    <ul className="flex">
                                        <li className="mr-3">
                                            <i className="fa-solid fa-calendar"></i>
                                            May 4,2019
                                        </li>
                                        <li>
                                            <i className="fa-solid fa-comment"></i>
                                            5
                                        </li>
                                    </ul>
                                    {/*title*/}
                                    <h5 className="my-4"><NavLink to="">6 ways to prepare breakfast for 30</NavLink></h5>
                                    <p>Sed quia non numquam modi tempora indunt ut labore et dolore magnam aliquam quaerat</p>
                                </div>
                                {/*read more*/}
                                <div className="my-2">
                                    <button className="read_more px-4 flex items-center ">read more <i className="fa-solid fa-arrow-right ml-3"></i> </button>
                                </div>
                            </div>
                            {/*blog 6*/}
                            <div className="col-md-6 mb-4">
                                {/*blog image*/}
                                <div className="w-[100%]">
                                    <img className="w-[100%]" src="assest\img\blog\blog-6.jpg" alt="" />
                                </div>
                                {/*blog content*/}
                                <div className="mt-4">
                                    {/*icons*/}
                                    <ul className="flex">
                                        <li className="mr-3">
                                            <i className="fa-solid fa-calendar"></i>
                                            May 4,2019
                                        </li>
                                        <li>
                                            <i className="fa-solid fa-comment"></i>
                                            5
                                        </li>
                                    </ul>
                                    {/*title*/}
                                    <h5 className="my-4"><NavLink to="">Visit the clean farm in the US</NavLink></h5>
                                    <p>Sed quia non numquam modi tempora indunt ut labore et dolore magnam aliquam quaerat</p>
                                </div>
                                {/*read more*/}
                                <div className="my-2">
                                    <button className="read_more px-4 flex items-center ">read more <i className="fa-solid fa-arrow-right ml-3"></i> </button>
                                </div>
                            </div>

                            <hr className="w-100 my-3"></hr>

                            <div className="col-lg-12 num-button">
                                <button>1</button>
                                <button className="mx-2">2</button>
                                <button>3</button>
                                <button className="ml-2"><i className="fa-solid fa-arrow-right"></i></button>
                            </div>

                            
                        </div>

                    </div>

                </div>
            </div>


        </main>
    )
}
export default MainBlog;