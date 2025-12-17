import { NavLink } from "react-router";
function Footer() {
    return (
        <footer className="footer flex justify-center items-center">
            <div className="container">
                <div className="row flex justify-center items-center">
                    {/*ogani*/}
                    <div className="col-lg-4 col-md-6 logo">
                        {/*logo*/}
                        <div className="mb-3">
                            <img src="assest\img\logo.png" alt="" />
                        </div>
                        {/*info*/}
                        <ul>
                            <li>Address: 60-49 Road 11378 New York</li>
                            <li className="my-2">Phone: +65 11.188.888</li>
                            <li>Email: hello@colorlib.com</li>
                        </ul>
                    </div>
                    {/*Useful Links*/}
                    <div className="col-lg-4 col-md-6 useful-lins">
                        {/*tilte*/}
                        <div className="mb-3">
                            <h6>Useful Links</h6>
                        </div>
                         {/*links*/}
                        <div className="flex">
                            <ul className="mr-5">
                                <li><NavLink to="">About Us</NavLink></li>
                                <li><NavLink to="">About Our Shop</NavLink></li>
                                <li><NavLink to="">Secure Shopping</NavLink></li>
                                <li><NavLink to="">Delivery infomation</NavLink></li>
                                <li><NavLink to="">Privacy Policy</NavLink></li>
                                <li><NavLink to="">Our Sitemap</NavLink></li>
                                <li><NavLink to=""></NavLink></li>
                            </ul>
                            <ul>
                                <li><NavLink to="">Who We Are</NavLink></li>
                                <li><NavLink to="">Our Services</NavLink></li>
                                <li><NavLink to="">Projects</NavLink></li>
                                <li><NavLink to="">Contact</NavLink></li>
                                <li><NavLink to="">Innovation</NavLink></li>
                                <li><NavLink to="">Testimonials</NavLink></li>
                            </ul>
                        </div>

                    </div>

                    {/*email*/}
                    <div className="col-lg-4 col-md-12 mb-4 email">
                        {/*tilte*/}
                        <div className="w-[100%]">
                            <h6 className="mb-3">Join Our Newsletter Now</h6>
                            <p>Get E-mail updates about our latest shop and special offers</p>
                        </div>

                        {/*form*/}
                        <div className="ema-il">
                        <form className="h-[46px] my-4" action="">
                            <input className="pl-4  h-[100%] w-[100%]" type="text" placeholder="enter your email" />
                            <button  className="px-3 main-button h-[100%]" type="sumbit">subscrip</button>
                        </form>
                        </div>
                        {/*social*/}
                        <div className="social">
                            <ul className="flex">
                                <li className="mr-3"><i className="fa-brands fa-facebook-f"></i></li>
                                <li className="mr-3"><i className="fa-brands fa-instagram"></i></li>
                                <li className="mr-3"><i className="fa-brands fa-x-twitter"></i></li>
                                <li className="mr-3"><i className="fa-brands fa-threads"></i></li>
                            </ul>

                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}
export default Footer;