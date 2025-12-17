import { NavLink,useLocation } from "react-router";
function ClickHere(){
    return(
        <div className="click-here">
            <div className="container">
                <div className="row">
                    <div className="col-md-12">
                        <div className="click-content w-[100%] text-center py-3">
                            <h4><i className="fa fa-tag iconn mr-1"></i> Have a coupon? <NavLink className="linkk" to="">Click here</NavLink> to enter your code </h4>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    )
}
export default ClickHere;