import { FreeMode, Pagination, Navigation, Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/free-mode';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
function SaleOff() {
    return (
        <div className='sale-off'>
            <div className="container">
                <div className="row">
                    {/*title*/}
                    <div className="col-md-12 mb-5 ">
                        <h2 className="tilte-section">sale off</h2>
                        <hr className="mt-2 hr-title w-[120px]" />
                    </div>
                    {/*sliders*/}
                    <div className="col-md-12">
                        <Swiper
                            slidesPerView={4}
                            spaceBetween={0}
                            freeMode={true}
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
                                    slidesPerView: 2,
                                    spaceBetween: 10,
                                },
                                992: {
                                    slidesPerView: 4,
                                    spaceBetween: 15,
                                },
                            }}
                        >
                            <SwiperSlide>
                                <div className='slide-content text-center'>
                                    {/*image*/}
                                    <img src="\assest\img\categories\cat-1.jpg" alt="" />
                                    {/*info*/}
                                    <div className='mt-3'>
                                        {/*title*/}
                                        <span>dried fruit</span>
                                        <h5 className='mt-1 mb-2'>rainis nuts</h5>
                                        {/*price*/}
                                        <div className='price flex justify-center items-center'>
                                            <h3 className='mr-3'>30.00$</h3>
                                            <span>36.00$</span>
                                        </div>
                                    </div>
                                    {/*icons*/}
                                    <div className='common-icon flex justify-center'>
                                        <div className="icon-style flex justify-center items-center">
                                            <i className="fa fa-heart i-style"></i>
                                        </div>
                                        <div className="icon-style flex justify-center items-center mx-3 ">
                                            <i className="fa fa-share i-style"></i>
                                        </div>
                                        <div className="icon-style flex justify-center items-center">
                                            <i className="fa fa-cart-shopping i-style"></i>
                                        </div>
                                    </div>
                                </div>
                            </SwiperSlide>
                            <SwiperSlide>
                                <div className='slide-content text-center'>
                                    {/*image*/}
                                    <img src="\assest\img\categories\cat-2.jpg" alt="" />
                                    {/*info*/}
                                    <div className='mt-3'>
                                        {/*title*/}
                                        <span>dried fruit</span>
                                        <h5 className='mt-1 mb-2'>rainis nuts</h5>
                                        {/*price*/}
                                        <div className='price flex justify-center items-center'>
                                            <h3 className='mr-3'>30.00$</h3>
                                            <span>36.00$</span>
                                        </div>
                                    </div>
                                    {/*icons*/}
                                    <div className='common-icon flex justify-center'>
                                        <div className="icon-style flex justify-center items-center">
                                            <i className="fa fa-heart i-style"></i>
                                        </div>
                                        <div className="icon-style flex justify-center items-center mx-3 ">
                                            <i className="fa fa-share i-style"></i>
                                        </div>
                                        <div className="icon-style flex justify-center items-center">
                                            <i className="fa fa-cart-shopping i-style"></i>
                                        </div>
                                    </div>
                                </div>
                            </SwiperSlide>
                            <SwiperSlide>
                                <div className='slide-content text-center'>
                                    {/*image*/}
                                    <img src="\assest\img\categories\cat-3.jpg" alt="" />
                                    {/*info*/}
                                    <div className='mt-3'>
                                        {/*title*/}
                                        <span>dried fruit</span>
                                        <h5 className='mt-1 mb-2'>rainis nuts</h5>
                                        {/*price*/}
                                        <div className='price flex justify-center items-center'>
                                            <h3 className='mr-3'>30.00$</h3>
                                            <span>36.00$</span>
                                        </div>
                                    </div>
                                    {/*icons*/}
                                    <div className='common-icon flex justify-center'>
                                        <div className="icon-style flex justify-center items-center">
                                            <i className="fa fa-heart i-style"></i>
                                        </div>
                                        <div className="icon-style flex justify-center items-center mx-3 ">
                                            <i className="fa fa-share i-style"></i>
                                        </div>
                                        <div className="icon-style flex justify-center items-center">
                                            <i className="fa fa-cart-shopping i-style"></i>
                                        </div>
                                    </div>
                                </div>
                            </SwiperSlide>
                            <SwiperSlide>
                                <div className='slide-content text-center'>
                                    {/*image*/}
                                    <img src="\assest\img\categories\cat-4.jpg" alt="" />
                                    {/*info*/}
                                    <div className='mt-3'>
                                        {/*title*/}
                                        <span>dried fruit</span>
                                        <h5 className='mt-1 mb-2'>rainis nuts</h5>
                                        {/*price*/}
                                        <div className='price flex justify-center items-center'>
                                            <h3 className='mr-3'>30.00$</h3>
                                            <span>36.00$</span>
                                        </div>
                                    </div>
                                    {/*icons*/}
                                    <div className='common-icon flex justify-center'>
                                        <div className="icon-style flex justify-center items-center">
                                            <i className="fa fa-heart i-style"></i>
                                        </div>
                                        <div className="icon-style flex justify-center items-center mx-3 ">
                                            <i className="fa fa-share i-style"></i>
                                        </div>
                                        <div className="icon-style flex justify-center items-center">
                                            <i className="fa fa-cart-shopping i-style"></i>
                                        </div>
                                    </div>
                                </div>
                            </SwiperSlide>
                            <SwiperSlide>
                                <div className='slide-content text-center'>
                                    {/*image*/}
                                    <img src="\assest\img\categories\cat-1.jpg" alt="" />
                                    {/*info*/}
                                    <div className='mt-3'>
                                        {/*title*/}
                                        <span>dried fruit</span>
                                        <h5 className='mt-1 mb-2'>rainis nuts</h5>
                                        {/*price*/}
                                        <div className='price flex justify-center items-center'>
                                            <h3 className='mr-3'>30.00$</h3>
                                            <span>36.00$</span>
                                        </div>
                                    </div>
                                    {/*icons*/}
                                    <div className='common-icon flex justify-center'>
                                        <div className="icon-style flex justify-center items-center">
                                            <i className="fa fa-heart i-style"></i>
                                        </div>
                                        <div className="icon-style flex justify-center items-center mx-3 ">
                                            <i className="fa fa-share i-style"></i>
                                        </div>
                                        <div className="icon-style flex justify-center items-center">
                                            <i className="fa fa-cart-shopping i-style"></i>
                                        </div>
                                    </div>
                                </div>
                            </SwiperSlide>
                            <SwiperSlide>
                                <div className='slide-content text-center'>
                                    {/*image*/}
                                    <img src="\assest\img\categories\cat-2.jpg" alt="" />
                                    {/*info*/}
                                    <div className='mt-3'>
                                        {/*title*/}
                                        <span>dried fruit</span>
                                        <h5 className='mt-1 mb-2'>rainis nuts</h5>
                                        {/*price*/}
                                        <div className='price flex justify-center items-center'>
                                            <h3 className='mr-3'>30.00$</h3>
                                            <span>36.00$</span>
                                        </div>
                                    </div>
                                    {/*icons*/}
                                    <div className='common-icon flex justify-center'>
                                        <div className="icon-style flex justify-center items-center">
                                            <i className="fa fa-heart i-style"></i>
                                        </div>
                                        <div className="icon-style flex justify-center items-center mx-3 ">
                                            <i className="fa fa-share i-style"></i>
                                        </div>
                                        <div className="icon-style flex justify-center items-center">
                                            <i className="fa fa-cart-shopping i-style"></i>
                                        </div>
                                    </div>
                                </div>
                            </SwiperSlide>
                            <SwiperSlide>
                                <div className='slide-content text-center'>
                                    {/*image*/}
                                    <img src="\assest\img\categories\cat-3.jpg" alt="" />
                                    {/*info*/}
                                    <div className='mt-3'>
                                        {/*title*/}
                                        <span>dried fruit</span>
                                        <h5 className='mt-1 mb-2'>rainis nuts</h5>
                                        {/*price*/}
                                        <div className='price flex justify-center items-center'>
                                            <h3 className='mr-3'>30.00$</h3>
                                            <span>36.00$</span>
                                        </div>
                                    </div>
                                    {/*icons*/}
                                    <div className='common-icon flex justify-center'>
                                        <div className="icon-style flex justify-center items-center">
                                            <i className="fa fa-heart i-style"></i>
                                        </div>
                                        <div className="icon-style flex justify-center items-center mx-3 ">
                                            <i className="fa fa-share i-style"></i>
                                        </div>
                                        <div className="icon-style flex justify-center items-center">
                                            <i className="fa fa-cart-shopping i-style"></i>
                                        </div>
                                    </div>
                                </div>
                            </SwiperSlide>
                            <SwiperSlide>
                                <div className='slide-content text-center'>
                                    {/*image*/}
                                    <img src="\assest\img\categories\cat-4.jpg" alt="" />
                                    {/*info*/}
                                    <div className='mt-3'>
                                        {/*title*/}
                                        <span>dried fruit</span>
                                        <h5 className='mt-1 mb-2'>rainis nuts</h5>
                                        {/*price*/}
                                        <div className='price flex justify-center items-center'>
                                            <h3 className='mr-3'>30.00$</h3>
                                            <span>36.00$</span>
                                        </div>
                                    </div>
                                    {/*icons*/}
                                    <div className='common-icon flex justify-center'>
                                        <div className="icon-style flex justify-center items-center">
                                            <i className="fa fa-heart i-style"></i>
                                        </div>
                                        <div className="icon-style flex justify-center items-center mx-3 ">
                                            <i className="fa fa-share i-style"></i>
                                        </div>
                                        <div className="icon-style flex justify-center items-center">
                                            <i className="fa fa-cart-shopping i-style"></i>
                                        </div>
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
export default SaleOff;