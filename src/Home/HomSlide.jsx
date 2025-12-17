import { FreeMode, Pagination, Navigation, Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/free-mode';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
function HomeSlide() {
    return (
        <div className="slide-home mb-16 ">
            <div className="container">
                <div className="row">
                    <div className="col-md-12">
                        <Swiper
                            slidesPerView={4}
                            spaceBetween={0}
                            freeMode={true}
                            navigation={{
                                nextEl: ".slide-next",
                                prevEl: ".slide-prev",
                            }}
                            autoplay={{
                                delay: 2000,
                                disableOnInteraction: false,
                            }}
                            loop={true}
                            modules={[FreeMode, Pagination, Navigation, Autoplay]}
                            className="mySwiper"
                            breakpoints={{
                                0: {
                                    slidesPerView: 1,
                                    spaceBetween: 10,
                                },
                                576: {
                                    slidesPerView: 1,
                                    spaceBetween: 10,
                                },
                                768: {      
                                    slidesPerView: 3,
                                    spaceBetween: 0,
                                },
                                992: {       
                                    slidesPerView: 4,
                                    spaceBetween: 0,
                                },
                            }}
                        >

                            <SwiperSlide>
                                <img src="\assest\img\categories\cat-1.jpg" alt="" />
                            </SwiperSlide>


                            <SwiperSlide>
                                <img src="\assest\img\categories\cat-2.jpg" alt="" />
                            </SwiperSlide>


                            <SwiperSlide>
                                <img src="\assest\img\categories\cat-3.jpg" alt="" />
                            </SwiperSlide>


                            <SwiperSlide>
                                <img src="\assest\img\categories\cat-4.jpg" alt="" />
                            </SwiperSlide>


                            <SwiperSlide>
                                <img src="\assest\img\categories\cat-1.jpg" alt="" />
                            </SwiperSlide>


                            <SwiperSlide>
                                <img src="\assest\img\categories\cat-2.jpg" alt="" />
                            </SwiperSlide>

                            <SwiperSlide>
                                <img src="\assest\img\categories\cat-3.jpg" alt="" />
                            </SwiperSlide>


                            <SwiperSlide>
                                <img src="\assest\img\categories\cat-4.jpg" alt="" />
                            </SwiperSlide>
                        </Swiper>
                        <div>
                            <div className="slide-prev">‹</div>
                            <div className="slide-next">›</div>
                        </div>
                    </div>
                </div>
            </div>
        </div >
    )
}
export default HomeSlide;