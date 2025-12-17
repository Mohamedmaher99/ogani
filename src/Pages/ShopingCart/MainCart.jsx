import { useSelector, useDispatch } from "react-redux";
import { incrementNum, decrementNum, deletProudct, upadateCart,getTotal,getdiscount } from '../../Features/ShopDetails/ShopDetailsSlice';
import { useEffect,useState } from "react";
function MainCart() {
    const [value,setValue]=useState("");
    const newImgg = useSelector((ne) => {
        return ne.numQuantaty.cartImg;
    })
    const allTotal=useSelector((allto)=>{
         return allto.numQuantaty.alltotal;
    })
    const dispatch = useDispatch();
    const isEmpty = newImgg.length === 0;
    const getValue=(v)=>{
        setValue(v.target.value);
    }
    const discountToatl=useSelector((d)=>{
        return d.numQuantaty.discountTotal;
    })
    console.log(newImgg)
    return (
        <main className="main-cart mb-10">
            <div className="container">
                <div className="row">
                    <div className="col-md-12">
                        {isEmpty ? (
                            <h2>your cart is empty</h2>
                        ) : (<div>
                            <div className="w-full overflow-auto">
                            <table className="min-w-[600px] w-[100%]">
                                <thead>
                                    <tr className="">
                                        <th>Products</th>
                                        <th>Price</th>
                                        <th>Quantity</th>
                                        <th>Total</th>
                                    </tr>
                                </thead>
                                {newImgg.map((it, index) => {
                                    return (
                                        <tbody key={it.id}>
                                            <tr className="">
                                                <td className="flex  items-center">
                                                    <img className="w-[120px] h-[120px]" src={it.src} alt="" />
                                                    <span className="ml-4 mt-2">{it.namee}</span>
                                                </td>
                                                <td className="price font-bold">{it.price}</td>
                                                <td>
                                                    <div className="quantaty w-[100px] flex justify-center items-center">
                                                        <button onClick={() => {dispatch(decrementNum(it.id)); dispatch(getTotal());}} className="incr-dcrem">-</button>
                                                        <div className="mx-4">{it.quantity}</div>
                                                        <button onClick={() => {dispatch(incrementNum(it.id)); dispatch(getTotal());}} className="incr-dcrem">+</button>
                                                    </div>
                                                </td>
                                                <td className="total font-bold">{it.total}$</td>
                                                <td onClick={() => {dispatch(deletProudct(index));dispatch(getTotal());}}>x</td>
                                            </tr>
                                        </tbody>

                                    )
                                })}

                            </table>
                            </div>
                            {/*bttons*/}
                            <div className="flex con-updat justify-between my-4">
                                <button>continue shoping</button>
                                <button onClick={() => dispatch(upadateCart())}>update cart</button>
                            </div>
                            {/*discound*/}
                            <div className="flex discount-total  justify-between ">
                                <div className="w-[50%] discount-coupon">
                                    {/*discount text*/}
                                    <span className="discount">Discount Codes</span>
                                    <div className="mt-4 flex coupon-button items-center">
                                        {/*input coupon*/}
                                        <input onKeyUp={getValue} className="mr-4" placeholder="enter your coupon code" type="text" name="cupon"></input>
                                        {/*apply buuton*/}
                                        <button onClick={()=>dispatch(getdiscount(value))}>apply your coupon</button>
                                    </div>
                                </div>
                                <div className="cart-total w-[50%] ">
                                    <h3>cart total</h3>
                                    <div className="flex justify-between items-center  mt-3">
                                        <span>subtotal</span>
                                        <h4>{allTotal}$</h4>
                                    </div>
                                    <hr className="my-3" />
                                    <div className="flex justify-between items-center mb-3">
                                        <span>total</span>
                                        <h4>{discountToatl}$</h4>
                                    </div>
                                    <div className="w-[100%] mt-2">
                                        <button className="w-[100%] py-2">proceed to checkout</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                        )
                        }

                    </div>
                </div>
            </div>
        </main>
    )
}
export default MainCart;