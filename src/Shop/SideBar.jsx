import { useState } from "react";
import { NavLink, useLocation } from "react-router";
import { FreeMode, Pagination, Navigation, Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/free-mode';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
function SideBar() {
    const [value, setValue] = useState("")
    const getvalue = (e) => {
        setValue(e.target.value)
    }
    return (
        <div className="side-bar mb-10">
            <div className="container">
                <div className="row">
                    <div className="col-md-12">
                        {/*department*/}
                        <div className="department">
                            <h4 className="mb-3">Department</h4>
                            <ul>
                                <li><NavLink to="">Fresh Meat</NavLink></li>
                                <li><NavLink to="">Vegetables</NavLink></li>
                                <li><NavLink to="">Fruit & Nut Gifts</NavLink></li>
                                <li><NavLink to="">Fresh Berries</NavLink></li>
                                <li><NavLink to="">Ocean Foods</NavLink></li>
                                <li><NavLink to="">Butter & Eggs</NavLink></li>
                                <li><NavLink to="">Fastfood</NavLink></li>
                                <li><NavLink to="">Fresh Onion</NavLink></li>
                                <li><NavLink to="">Papayaya & Crisps</NavLink></li>
                                <li><NavLink to="">Oatmeal</NavLink></li>
                            </ul>
                        </div>

                        {/*price*/}
                        <div className="price mt-4">
                            <h4 className="mb-3">price</h4>
                            <form className="w-[100%] price-rang" action="">
                                <input onChange={getvalue} className="w-[100%] slider" type="range" min="0" max="100" step="1" />
                            </form>
                            <span>{value}$</span>
                        </div>

                        {/*colors*/}
                        <div className="colors mt-4">
                            <h4 className="mb-3">colors</h4>
                            <div>
                                {/*white & gray*/}
                                <div className="flex">
                                    <div className="mr-5">
                                        <button className="btn-white border-2 border-black"></button>
                                    </div>
                                    <div>
                                        <button className="btn-orange"></button>
                                    </div>
                                </div>
                                {/*black & red*/}
                                <div className="flex">
                                    <div className="mr-5">
                                        <button className="btn-red"></button>
                                    </div>
                                    <div>
                                        <button className="btn-black"></button>
                                    </div>
                                </div>
                                {/*blue & green*/}
                                <div className="flex">
                                    <div className="mr-5">
                                        <button className="btn-blue"></button>
                                    </div>
                                    <div>
                                        <button className="btn-green"></button>
                                    </div>
                                </div>
                            </div>

                        </div>

                        {/*popular size*/}
                        <div className="mt-4 popular-size">
                            <h4 className="mb-3">popular size</h4>
                            {/*larg & medium*/}
                            <div>
                                <button className="mr-3">larg</button>
                                <button>medium</button>
                            </div>
                            {/*small & tiny*/}
                            <div>
                                <button className="mr-3">small</button>
                                <button>tiny</button>
                            </div>
                        </div>

                        {/*Latest Products*/}
                        <div className="Latest-Products mt-4">
                            <div className="mb-3 flex">
                                <h4 className="mr-2" >Latest Products</h4>
                                <div className='flex items-center'>
                                    <div className="slide-prev mr-2 flex justify-center items-center">‹</div>
                                    <div className="slide-next flex justify-center items-center">›</div>
                                </div>
                            </div>
                            <Swiper
                                slidesPerView={1}
                                spaceBetween={30}
                                freeMode={true}
                                navigation={{
                                    nextEl: ".slide-next",
                                    prevEl: ".slide-prev",
                                }}
                                autoplay={{
                                    delay: 1000,
                                    disableOnInteraction: false,
                                }}
                                loop={true}
                                modules={[FreeMode, Navigation, Autoplay]}
                                className="mySwiper"
                            >    {/*slide 1*/}
                                <SwiperSlide>
                                    <div className='flex'>
                                        <img src="\assest\img\latest-product\lp-1.jpg" alt="" />
                                        <div className='ml-4 mt-2'>
                                            <h6>Crab Pool Security</h6>
                                            <span>$30.00</span>
                                        </div>
                                    </div>
                                    <div className='flex mt-3'>
                                        <img src="\assest\img\latest-product\lp-2.jpg" alt="" />
                                        <div className='ml-4 mt-2'>
                                            <h6>Crab Pool Security</h6>
                                            <span>$30.00</span>
                                        </div>
                                    </div>
                                    <div className='flex mt-3'>
                                        <img src="\assest\img\latest-product\lp-3.jpg" alt="" />
                                        <div className='ml-4 mt-2'>
                                            <h6>Crab Pool Security</h6>
                                            <span>$30.00</span>
                                        </div>
                                    </div>
                                </SwiperSlide>
                                {/*slide 2*/}
                                <SwiperSlide>
                                    <div className='flex'>
                                        <img src="\assest\img\latest-product\lp-1.jpg" alt="" />
                                        <div className='ml-4 mt-2'>
                                            <h6>Crab Pool Security</h6>
                                            <span>$30.00</span>
                                        </div>
                                    </div>
                                    <div className='flex mt-3'>
                                        <img src="\assest\img\latest-product\lp-2.jpg" alt="" />
                                        <div className='ml-4 mt-2'>
                                            <h6>Crab Pool Security</h6>
                                            <span>$30.00</span>
                                        </div>
                                    </div>
                                    <div className='flex mt-3'>
                                        <img src="\assest\img\latest-product\lp-3.jpg" alt="" />
                                        <div className='ml-4 mt-2'>
                                            <h6>Crab Pool Security</h6>
                                            <span>$30.00</span>
                                        </div>
                                    </div>
                                </SwiperSlide>
                            </Swiper>

                        </div>

                    </div>
                </div>
            </div>

        </div>
    )
}
export default SideBar;