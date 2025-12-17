import { createSlice } from "@reduxjs/toolkit";
const ShopDetailsSlice = createSlice({
    name: "shopDetails",
    initialState: {
        intialNum: 0,
        imgslide: [],
        slideSelect: 0,
        cartImg: [],
        currntQuantaty: 1,
        setIndex: 0,
        alltotal: 0,
        discountTotal: 0,
    },
    reducers: {
        setImages: (state, action) => {
            state.imgslide = action.payload;
        },
        setSlideIndex: (state, action) => {
            state.slideSelect = action.payload;
        },
        setIndex: (state, action) => {
            state.imgslide.filter((it) => {
                it.total = parseInt(it.price) * parseInt(it.quantity);
                if (it.id === state.slideSelect) {
                    if (!state.cartImg.some((e) => e.id === it.id)) {
                        state.cartImg.push({ ...it })
                    }
                }
            })
        },
        upadateCart: (state, action) => {
            state.cartImg = [];
        },
        incrementNum: (state, action) => {
            const id = action.payload
            state.imgslide = state.imgslide.map((itm) => {
                if (itm.id === state.slideSelect) {
                    return { ...itm, quantity: +itm.quantity + 1 };
                }
                return itm;
            })
            state.cartImg = state.cartImg.map((i) => {
                if (i.id === id) {
                    return { ...i, quantity: +i.quantity + 1, total: parseInt(+i.quantity + 1) * parseInt(i.price) }
                }
                return i;
            })
        },
        decrementNum: (state, action) => {
            const id = action.payload
            state.imgslide = state.imgslide.map((itm) => {
                if (itm.id === state.slideSelect) {
                    state.currntQuantaty -= 1;
                    if (itm.quantity > 1) {
                        return { ...itm, quantity: +itm.quantity - 1 };
                    }
                    else {
                        itm.quantity = 1;
                    }
                }
                return itm;
            })
            state.cartImg = state.cartImg.map((i) => {
                if (i.id === id) {
                    return { ...i, quantity: +i.quantity - 1, total: parseInt(+i.quantity - 1) * parseInt(i.price) }
                }
                return i;
            })

        },
        deletProudct: (state, action) => {
            const index = action.payload;
            state.cartImg.splice(index, 1);
        },
        getTotal: (state, action) => {
            const value = action.payload;
            var totall = 0;
            state.cartImg.forEach((itt) => {
                totall += parseInt(itt.total)
            })
            state.alltotal = totall;
            state.discountTotal=state.alltotal;
        },
        getdiscount: (state, action) => {
            const value = action.payload;
            switch (value) {
                case "":
                    state.discountTotal = state.alltotal
                    break;
                case "123":
                    state.discountTotal = state.alltotal - 30
                    break;
                case "345":
                    state.discountTotal = state.alltotal-50
                    break;
            }
        }

    }
})
export const { incrementNum, decrementNum, setImages, setIndex, setSlideIndex, deletProudct, upadateCart, getTotal, getdiscount } = ShopDetailsSlice.actions;
export default ShopDetailsSlice.reducer;