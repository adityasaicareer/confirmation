import {configureStore} from "@reduxjs/toolkit";

import confirmationslice from "./confirmationslice";

export const store=configureStore({
    reducer:{
        confirmation:confirmationslice.reducer,
    }
})
