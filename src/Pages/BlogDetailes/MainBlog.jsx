import { NavLink } from "react-router";
function MainBlog() {
    return (
        <main className="main-blog mb-10">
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
                    <div className="col-md-7 col-lg-8 side-right ">
                        {/*image and info*/}
                        <div>
                            <img className="w-[100%]" src="assest\img\blog\details\details-pic.jpg" alt="" />
                            <p className="mt-4">
                                Sed porttitor lectus nibh. Vestibulum ac diam sit amet quam vehicula elementum sed sit amet dui. Curabitur non nulla sit amet nisl tempus convallis quis ac lectus. Mauris blandit aliquet elit, eget tincidunt nibh pulvinar a. Vivamus magna justo, lacinia eget consectetur sed, convallis at tellus. Sed porttitor lectus nibh. Donec sollicitudin molestie malesuada. Curabitur non nulla sit amet nisl tempus convallis quis ac lectus. Proin eget tortor risus. Donec rutrum congue leo eget malesuada. Curabitur non nulla sit amet nisl tempus convallis quis ac lectus. Donec sollicitudin molestie malesuada. Nulla quis lorem ut libero malesuada feugiat. Curabitur arcu erat, accumsan id imperdiet et, porttitor at sem.
                            </p>
                            <h3 className="my-3">
                                The corner window forms a place within a place that is a resting point within the large space.
                            </h3>
                            <p>The study area is located at the back with a view of the vast nature. Together with the other buildings, a congruent story has been managed in which the whole has a reinforcing effect on the components. The use of materials seeks connection to the main house, the adjacent stables

                            </p>
                        </div>
                        {/*person*/}
                        <div className="person mt-5 flex justify-between">
                            {/*person info*/}
                            <div className="flex items-center">
                                <div className="img-pers">
                                    <img src="assest\img\blog\details\details-author.jpg" alt="" />
                                </div>
                                <div className="ml-3">
                                    <h5>Michael Scofield</h5>
                                    <span>admin</span>
                                </div>
                            </div>
                            {/*person cate and tag*/}
                            <div>
                                <div className="flex cate mb-3">
                                    <h5>Categories:</h5>
                                    <span>Food</span>
                                </div>
                                <div className="flex">
                                    <h5>Tags:</h5>
                                    <span>All, Trending, Cooking, Healthy Food, Life Style</span>
                                </div>

                            </div>

                        </div>
                    </div>
                </div>
            </div>
            <hr className="w-[100%] my-5" />
        </main>
    )
}
export default MainBlog;