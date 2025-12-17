
import { FreeMode, Pagination, Navigation, Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/free-mode';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from "react-redux";
import { incrementNum, decrementNum,setImages,setIndex,setSlideIndex,getTotal,getdiscount } from '../../Features/ShopDetails/ShopDetailsSlice';
function Main() {
    const imgesSlider = [
        {
            src: "/assest/img/product/product-1.jpg",
            namee: "orange",
            price: "220$",
            quantity: "1",
            id: 0,
            total:""

        },
        {
            src: "/assest/img/product/product-2.jpg",
            namee: "fruit & more",
            price: "300$",
            quantity: "1",
            id: 1,
            total:""


        },
        {
            src: "/assest/img/product/product-3.jpg",
            namee: "vegatabels",
            price: "100$",
            quantity: "1",
            id: 2,
            total:""
        },
        {
            src: "/assest/img/product/product-9.jpg",
            namee: "juice",
            price: "150$",
            quantity: "1",
            id: 3,
            total:""

        },
        {
            src: "/assest/img/product/product-5.jpg",
            namee: "orange",
            price: "220$",
            quantity: "1",
            id: 4,
            total:""

        },
        {
            src: "/assest/img/product/product-6.jpg",
            namee: "fruit & more",
            price: "300$",
            quantity: "1",
            id: 5,
            total:""

        },
        {
            src: "/assest/img/product/product-7.jpg",
            namee: "vegatabels",
            price: "100$",
            quantity: "1",
            id: 6,
            total:""
        },
        {
            src: "/assest/img/product/product-8.jpg",
            namee: "juice",
            price: "150$",
            quantity: "1",
            id: 7,
            total:""

        },

    ]
    const [slideSelect, setSlidSelect] = useState(0);
    const newImgg = useSelector((ne) => {
        return ne.numQuantaty.imgslide;
    })
    const currtquantaty=useSelector((cq)=>{
        return cq.numQuantaty.currntQuantaty
    })
    const dispatch = useDispatch();
    useEffect(() => {
        dispatch(setImages(imgesSlider));
    },[]);


    const icrementValue = () => {
        dispatch(incrementNum());
        dispatch(getTotal());
    }
    const decrementValue = () => {
        dispatch(decrementNum());
        dispatch(getTotal());
    }
    const addToCart=()=>{
        dispatch(setIndex());
        dispatch(getTotal());
    }
    console.log(newImgg)

    return (
        <main className="main-section mb-10">
            <div className="container">
                <div className="row">
                    <div className="col-md-6 left-side">
                        <div className="img-show mb-3">
                            {(newImgg[slideSelect] &&
                                <img className='w-[100%]' src={newImgg[slideSelect].src} alt="" />
                            )}
                        </div>
                        <div className="slider">
                            <Swiper
                                slidesPerView={4}
                                spaceBetween={10}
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
                                        slidesPerView: 4,
                                        spaceBetween: 10,
                                    },
                                    576: {
                                        slidesPerView: 4,
                                        spaceBetween: 10,
                                    },
                                    768: {
                                        slidesPerView: 4,
                                        spaceBetween: 10,
                                    },
                                    992: {
                                        slidesPerView: 4,
                                        spaceBetween: 10,
                                    },
                                }}
                            >
                                {newImgg.map((i, index) => {
                                    return (
                                        <SwiperSlide onClick={() => { setSlidSelect(index); dispatch(setSlideIndex(index)) }} key={index}>
                                            <img src={i.src} alt="" />
                                        </SwiperSlide>
                                    )
                                })}

                            </Swiper>
                        </div>
                    </div>

                    <div className="col-md-6 right-slide mt-3">
                        {(newImgg[slideSelect] &&
                            <div>
                                {/*name*/}
                                <h3 className="pro-name">{newImgg[slideSelect].namee}</h3>
                                {/*rate*/}
                                <div className='rate flex my-3 items-center '>
                                    <ul className='flex'>
                                        <li> <i className="fa-solid fa-star starr"></i> </li>
                                        <li> <i className="fa-solid fa-star starr"></i> </li>
                                        <li> <i className="fa-solid fa-star starr"></i> </li>
                                        <li> <i className="fa-solid fa-star starr"></i> </li>
                                    </ul>
                                    <span className="ml-2">(18 reviews)</span>
                                </div>
                                {/*price*/}
                                <div className='price'>
                                    <h5>{newImgg[slideSelect].price}</h5>
                                </div>
                                {/*info*/}
                                <div className='info my-3'>
                                    <p>
                                        Mauris blandit aliquet elit, eget tincidunt nibh pulvinar a. Vestibulum ac diam sit amet quam vehicula elementum sed sit amet dui. Sed porttitor lectus nibh. Vestibulum ac diam sit amet quam vehicula elementum sed sit amet dui. Proin eget tortor risus.
                                    </p>
                                </div>

                                {/*add to cart*/}
                                <div className='addto-cart flex my-7 items-center'>
                                    {/*increment decrement*/}
                                    <div className='incr-decr flex items-center py-2 px-3'>
                                        <button className="incr-dcrem" onClick={decrementValue} >-</button>
                                        <span className="mx-4">{newImgg[slideSelect].quantity}</span>
                                        <button className="incr-dcrem" onClick={icrementValue}>+</button>
                                    </div>
                                    {/*add to cart*/}
                                    <div className="cartt mx-3">
                                        <button onClick={addToCart} className="py-3 px-5 main-button">add to cart</button>
                                    </div>
                                    {/*heart*/}
                                    <div className='heart'>
                                        <button className='py-3 px-3'>
                                            <i className='fa fa-heart'></i>
                                        </button>
                                    </div>
                                </div>

                                <hr className='my-4' />
                                {/*details*/}
                                <div className='details '>
                                    {/*Availability*/}
                                    <div className='flex items-center mt-4'>
                                        <h4 >Availability</h4>
                                        <span className='ml-12'>In Stock</span>
                                    </div>
                                    {/*Shipping*/}
                                    <div className='flex items-center mt-4'>
                                        <h4 >Shipping</h4>
                                        <span className='ml-12'>01 day shipping. <span className='sp-red'>Free pickup today</span></span>
                                    </div>
                                    {/*Weight*/}
                                    <div className='flex items-center mt-4'>
                                        <h4 >Weight</h4>
                                        <span className='ml-12'>0.5 kg</span>
                                    </div>
                                    {/*Share on*/}
                                    <div className='flex items-center mt-4'>
                                        <h4 >Share on</h4>
                                        <ul className="flex ml-12">
                                            <li className="mr-3"><i className="fa-brands fa-facebook-f"></i></li>
                                            <li className="mr-3"><i className="fa-brands fa-instagram"></i></li>
                                            <li className="mr-3"><i className="fa-brands fa-x-twitter"></i></li>
                                            <li className="mr-3"><i className="fa-brands fa-threads"></i></li>
                                        </ul>
                                    </div>


                                </div>

                            </div>
                        )}
                    </div>
                </div>
            </div>
        </main>
    )
}
export default Main;