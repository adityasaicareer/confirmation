"use client";
import Link from 'next/link';
import React from 'react';
import { useSelector, useDispatch } from "react-redux";
import {setseller,setbuyer,setinvoiceno,setdate} from "../store/confirmationslice";
function Form(){
    const dispatch = useDispatch();
    const { seller, buyer, invoiceno, date } = useSelector((s) => s.confirmation);

    return <div className="flex justify-center">
        <div className="shadow-2xl shadow-amber-500/50 flex flex-col items-start w-[75%] rounded-lg p-4">
            <h1 className="text-[clamp(1rem,5vw,3.5rem)] text-amber-400 font-bold font-mono">Order Confirmation</h1>
            <form className="flex flex-col *:font-bold [&>label]:text-[clamp(0.8rem,2vw,1.5rem)] [&>input]:text-[clamp(0.5rempx,5vw,2rem)] [&>input]:p-[clamp(2px,5vw,10px)] [&>input]:border  w-full  [&>input]:rounded-lg [&>input]:border-amber-500 [&>input]:p-[clamp(2px\,5vw\,10px)]">
                <label>Seller Name:</label>
                <input type="text" onChange={(e)=>dispatch(setseller(e.target.value))} value={seller}/>
                <label>Buyer Name:</label>
                <input type="text" onChange={(e)=>dispatch(setbuyer(e.target.value))} value={buyer}/>
                <label>Invoice Number</label>
                <input type="text" onChange={(e)=>dispatch(setinvoiceno(e.target.value))} value={invoiceno}/>
                <label>Invoice Data</label>
                <input type="date" onChange={e=>dispatch(setdate(e.target.value))} value={date}/>
                <label>Payment</label>
                <input type="text" />
                <label>Delivery</label>
                <input type="text" />
                <button type="submit" className="mt-2 border border-amber-500 hover:bg-amber-400 transition-all ease-in duration-300  active:bg-white p-[clamp(2px,5vw,10px)]">Submit</button>
            </form>


        </div>

    </div>

}

export default Form;