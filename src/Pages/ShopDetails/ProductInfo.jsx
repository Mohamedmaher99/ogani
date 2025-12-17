import { useState } from "react";
function ProductInfo() {
    const [para,setPara]=useState("desc")
    const showPara=(pa)=>{
        setPara(pa);
    }
    return (
        <div className="pro-info my-16">
            <div className="container">
                <div className="row">
                    <div className="col-md-12 flex flex-col justify-center items-center">
                        <div className="section-buuton">
                            <button className={`${para=="desc"?"active":""}`} onClick={()=>showPara("desc")}>Description</button>
                            <button  onClick={()=>showPara("info")} className={`mx-16 buut-center ${para=="info"?"active":""} `}>Information</button>
                            <button className={`${para=="rev"?"active":""}`} onClick={()=>showPara("rev")}>Reviews (1)</button>
                        </div>
                        {/*pro info text*/}
                        <div className="pro-info-txt">
                            <h6 className="my-3">Products Infomation</h6>
                            <p className={`${para=="desc"?"d-block":"d-none"}`}>Vestibulum ac diam sit amet quam vehicula elementum sed sit amet dui. Pellentesque in ipsum id orci porta dapibus. Proin eget tortor risus. Vivamus suscipit tortor eget felis porttitor volutpat. Vestibulum ac diam sit amet quam vehicula elementum sed sit amet dui. Donec rutrum congue leo eget malesuada. Vivamus suscipit tortor eget felis porttitor volutpat. Curabitur arcu erat, accumsan id imperdiet et, porttitor at sem. Praesent sapien massa, convallis a pellentesque nec, egestas non nisi. Vestibulum ac diam sit amet quam vehicula elementum sed sit amet dui. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia Curae; Donec velit neque, auctor sit amet aliquam vel, ullamcorper sit amet ligula. Proin eget tortor risus.

                            </p>
                            <p className={`${para=="info"?"d-block":"d-none"}`} >Praesent sapien massa, convallis a pellentesque nec, egestas non nisi. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris blandit aliquet elit, eget tincidunt nibh pulvinar a. Cras ultricies ligula sed magna dictum porta. Cras ultricies ligula sed magna dictum porta. Sed porttitor lectus nibh. Mauris blandit aliquet elit, eget tincidunt nibh pulvinar a.</p>
                            <p className={`${para=="rev"?"d-block":"d-none"}`}>Vestibulum ac diam sit amet quam vehicula elementum sed sit amet dui. Pellentesque in ipsum id orci porta dapibus. Proin eget tortor risus. Vivamus suscipit tortor eget felis porttitor volutpat. Vestibulum ac diam sit amet quam vehicula elementum sed sit amet dui. Donec rutrum congue leo eget malesuada. Vivamus suscipit tortor eget felis porttitor volutpat. Curabitur arcu erat, accumsan id imperdiet et, porttitor at sem. Praesent sapien massa, convallis a pellentesque nec,</p>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    )
}
export default ProductInfo;