import { NavLink } from "react-router";
function MyLike(){
    return(
        <div className="the-blog mb-16">
                    <div className="container flex justify-center">
                        <div className="row">
                            {/*the blog title*/}
                            <div className="col-md-12 text-center mb-5 ">
                                <h2 className="tilte-section">Post You May Like</h2>
                                <hr className="mt-2 hr-title m-auto" />
                            </div>
                            {/*blog 1*/}
                            <div className="col-md-4 mt-4">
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
                            </div>
                            {/*blog 2*/}
                            <div className="col-md-4 mt-4">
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
                            </div>
                            {/*blog 3*/}
                            <div className="col-md-4 mt-4">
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
                            </div>
                        </div>
                    </div>
        
                </div>

    )
}
export default MyLike;