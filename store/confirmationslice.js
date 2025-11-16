import {createSlice,PayloadAction} from "@reduxjs/toolkit";

const initialState={
    seller:"",
    buyer:"",
    invoiceno:"",
    date:""
}
const confirmationSlice=createSlice({
    name:"confirmation",
    initialState,
    reducers:{
        setseller(state,action){
            state.seller=action.payload
        },
        setbuyer(state,action){
            state.buyer=action.payload
        },
        setinvoiceno(state,action){
            state.invoiceno=action.payload
        },
        setdate(state,action){
            state.date=action.payload
        }
    }

})

export const {setseller,setbuyer,setinvoiceno,setdate}=confirmationSlice.actions;
export default confirmationSlice;