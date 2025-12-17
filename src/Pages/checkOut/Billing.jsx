import { NavLink, useLocation } from "react-router";
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
function Billing() {
    const [create, setCreate] = useState(false);
    const [ship, setShip] = useState(false)
    const [createOrder, setCreateOrder] = useState(false)
    const [payment, setpayment] = useState(false)
    const [paypal, setpaypal] = useState(false)
    const newImgg = useSelector((ne) => {
        return ne.numQuantaty.cartImg;
    })
    const allTotal = useSelector((allto) => {
        return allto.numQuantaty.alltotal;
    })
    const discountToatl = useSelector((d) => {
        return d.numQuantaty.discountTotal;
    })
    console.log(create)
    return (
        <div className="blling my-12">
            <div className="container">
                <div className="row">
                    {/*billing text*/}
                    <div className="col-md-12 col-12 billing-title">
                        <h3>Billing Details</h3>
                        <hr className="w-[100%] my-3" />
                    </div>
                    <div className="col-md-8 col-12">
                        <div className="row">
                            {/*first name*/}
                            <div className="col-lg-6 col-md-12 mt-3">
                                <span >Fist Name</span>
                                <input className="mt-2" type="text" name="fname" />
                            </div>
                            {/*last name*/}
                            <div className="col-lg-6 col-md-12 mt-3">
                                <span >last Name</span>
                                <input className="mt-2" type="text" name="lname" />
                            </div>
                            {/*country*/}
                            <div className="col-md-12 mt-3">
                                <span >Country</span>
                                <input className="mt-2" type="text" name="country" />
                            </div>
                            {/*Address**/}
                            <div className="col-md-12 mt-3">
                                <span >Address</span>
                                <input placeholder="street address" className="mt-2 mb-2 px-4" type="text" name="staddrees" />
                                <input placeholder="Apartment,suite,unit(optinal)" className="mt-2 px-4" type="text" name="suitadrees" />
                            </div>
                            {/*Town/City*/}
                            <div className="col-md-12 mt-3">
                                <span >Town/City</span>
                                <input className="mt-2 px-4" type="text" name="town" />
                            </div>
                            {/*Country/State*/}
                            <div className="col-md-12 mt-3">
                                <span >Country/State</span>
                                <input className="mt-2 px-4" type="text" name="CountryState" />
                            </div>
                            {/*Postcode / ZIP*/}
                            <div className="col-md-12 mt-3">
                                <span >Postcode / ZIP</span>
                                <input className="mt-2 px-4" type="text" name="PostcodeZIP" />
                            </div>
                            {/*Phone*/}
                            <div className="col-lg-6 col-md-12 mt-3">
                                <span >Phone</span>
                                <input className="mt-2" type="text" name="Phone*" />
                            </div>
                            {/*Email*/}
                            <div className="col-lg-6 col-md-12 mt-3">
                                <span >Email</span>
                                <input className="mt-2" type="text" name="Email" />
                            </div>
                            {/*create account*/}
                            <div className="col-md-12 mt-3 checkboox ">
                                <label className="ml-4" htmlFor="create">
                                    Create an account?
                                    <input  onClick={() => setCreate(e => !e)} id="create" type="checkbox" />
                                    <div className={` ${create ? "checkmark-acctive" : "checkmark"} ml-[12px] `}></div>
                                </label>
                                <br />
                                <p className="mt-2">Create an account by entering the information below. If you are a returning customer please login at the top of the page</p>
                            </div>
                            {/*Account Password*/}
                            <div className="col-md-12 mt-3">
                                <span >Account Password</span>
                                <input className="mt-2" type="text" name="AccountPassword*" />
                            </div>

                            {/*different address*/}
                            <div className="col-md-12 mt-3 checkboox ">
                                <label className="ml-4" htmlFor="ship">
                                    Ship to different address
                                    <input onClick={() => setShip(e => !e)} id="ship" type="checkbox" />
                                    <div className={`${ship ? "checkmark-acctive" : "checkmark"} ml-[12px] `}></div>
                                </label>
                            </div>
                            {/*order notes*/}
                            <div className="col-md-12 mt-3">
                                <span >Order notes</span>
                                <input placeholder="notes about your order" className="mt-2 px-4" type="text" name="ordernotes" />
                            </div>
                        </div>
                    </div>
                     {/*order*/}
                    <div className="col-md-4 col-12">
                        {/*pro detaiels*/}
                        <div className="your-order p-4 mt-4">
                            {/*your order text */}
                            <h3>your order</h3>
                            <hr className="my-3 w-[100%]"></hr>
                            {/*proudct & total*/}
                            <div>
                                {/*proudct & total text*/}
                                <div className="flex justify-between">
                                    <h4>proudcts</h4>
                                    <h4>total</h4>
                                </div>
                                {/*pro name and pro total*/}
                                {newImgg.map((pro) => {
                                    return (
                                        <div className="flex justify-between mt-3">
                                            <h5>{pro.namee}</h5>
                                            <h5>{pro.total}$</h5>
                                        </div>
                                    )
                                })}
                            </div>
                            <hr className="my-3 w-[100%]"></hr>
                            {/*total*/}
                            <div className="flex justify-between mt-3">
                                <h4>Total</h4>
                                <h4>{allTotal}$</h4>
                            </div>
                            <hr className="my-3 w-[100%]"></hr>
                            {/*sub total*/}
                            <div className="flex justify-between mt-3">
                                <h4>Subtotal</h4>
                                <h4 className="text-red-600">{discountToatl}$</h4>
                            </div>
                            <hr className="my-3 w-[100%]"></hr>
                            {/*check*/}
                            <div className=" mt-3 checkboox ">
                                <label className="ml-4 flex items-center" htmlFor="createorder">
                                    Create an account?
                                    <input onClick={() => setCreateOrder(e => !e)} id="createorder" type="checkbox" />
                                    <div className={`${createOrder ? "checkmark-acctive" : "checkmark"}`}></div>
                                </label>
                                <p className="my-3">Lorem ipsum dolor sit amet, consectetur adip elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
                            </div>
                            {/*check payment*/}
                            <div className=" mt-3 checkboox ">
                                <label className="ml-4 flex items-center" htmlFor="payment">
                                    Check payment
                                    <input onClick={() => setpayment(e => !e)} id="payment" type="checkbox" />
                                    <div className={`${payment ? "checkmark-acctive" : "checkmark"}`}></div>
                                </label>
                            </div>
                            {/*paypal*/}
                            <div className=" mt-3 checkboox ">
                                <label className="ml-4 flex items-center" htmlFor="paypal">
                                    Paypal
                                    <input onClick={() => setpaypal(e => !e)} id="paypal" type="checkbox" />
                                    <div className={`${paypal ? "checkmark-acctive" : "checkmark"}`}></div>
                                </label>
                            </div>
                            {/*place order*/}
                            <div className="place-order mt-4">
                                <button className="main-button">place order</button>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    )
}
export default Billing;