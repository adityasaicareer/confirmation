"use client";
import {useSelector} from "react-redux";
function Test()
{
    const {seller,buyer,invoiceno,date}=useSelector(s=>s.confirmation);
    return <div>
        <h1>Test page</h1>
        <p>{seller||"not loaded"}</p>
        <p>{buyer||"not loaded"}</p>
        <p>{invoiceno||"not loaded"}</p>
        <p>{date||"not loaded"}</p>
    </div>
}

export default Test;