import { FreeMode, Pagination, Navigation, Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/free-mode';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
function AllProudcts() {
    return (
        <div className="all-proudcts mb-16">
            <div className="container">
                <div className="row">
                    {/*Latest Products*/}
                    <div className="col-lg-4 col-md-6 mb-3">
                        {/*Latest Products title*/}
                        <div className='mb-4 flex items-center justify-between'>
                            <h4>Latest Products</h4>
                            <div className='flex items-center'>
                                <div className="slide-prev1 mr-3 flex justify-center items-center">‹</div>
                                <div className="slide-next1 flex justify-center items-center">›</div>
                            </div>
                        </div>
                        <Swiper
                            slidesPerView={1}
                            spaceBetween={30}
                            freeMode={true}
                            navigation={{
                                nextEl: ".slide-next1",
                                prevEl: ".slide-prev1",
                            }}
                            autoplay={{
                                delay: 2000,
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
                    {/*Top Rated Products*/}
                    <div className="col-lg-4 col-md-6 mb-3">
                        {/*Top Rated Products title*/}
                        <div className='mb-4 flex items-center justify-between'>
                            <h4>Top Rated Products</h4>
                            <div className='flex items-center'>
                                <div className="slide-prev2 mr-3 flex justify-center items-center">‹</div>
                                <div className="slide-next2 flex justify-center items-center">›</div>
                            </div>
                        </div>
                        <Swiper
                            slidesPerView={1}
                            spaceBetween={30}
                            freeMode={true}
                            navigation={{
                                nextEl: ".slide-next2",
                                prevEl: ".slide-prev2",
                            }}
                            autoplay={{
                                delay: 2000,
                                disableOnInteraction: false,
                            }}
                            loop={true}
                            modules={[FreeMode, Navigation, Autoplay]}
                            className="mySwiper"
                        >   {/*slide 1*/}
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
                    {/*Review Products*/}
                    <div className="col-lg-4 col-md-6 mb-3">
                        {/*Review Products title*/}
                        <div className='mb-4 flex items-center justify-between'>
                            <h4>Review Products</h4>
                            <div className='flex items-center'>
                                <div className="slide-prev3 mr-3 flex justify-center items-center">‹</div>
                                <div className="slide-next3 flex justify-center items-center">›</div>
                            </div>
                        </div>
                        <Swiper
                            slidesPerView={1}
                            spaceBetween={30}
                            freeMode={true}
                            navigation={{
                                nextEl: ".slide-next3",
                                prevEl: ".slide-prev3",
                            }}
                            autoplay={{
                                delay: 2000,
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
    )
}
export default AllProudcts;