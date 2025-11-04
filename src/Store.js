import { configureStore } from "@reduxjs/toolkit";
import Pastereducer from "../src/redux/PasteSlice";
export const Store=configureStore({
    reducer:{
        paste:Pastereducer,
    
    },
})