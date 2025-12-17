import {createSlice} from "@reduxjs/toolkit";
const headerSlice=createSlice({
    name:"header",
     initialState:{
        pageName:"",
     },
     reducers: {
        handlePageName:(state,action)=>{
            const {pageNamee}=action.payload;
            state.pageName=pageNamee;
        }
     }

})
export const {handlePageName}=headerSlice.actions;
export default headerSlice.reducer;