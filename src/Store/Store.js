import { configureStore } from "@reduxjs/toolkit";
import  handlePageName from "../Features/Header/HeaderSlice";
import ShopDetailsSlice from "../Features/ShopDetails/ShopDetailsSlice";

export const store=configureStore({
    reducer:{
        pagName:handlePageName,
        numQuantaty:ShopDetailsSlice,
    }
});