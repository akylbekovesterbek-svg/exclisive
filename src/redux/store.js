import { configureStore } from "@reduxjs/toolkit";
import categoryReducer from "./Slis/slice"
import productReducer from "./Slis/PraductSlice"
import wishReducer from "./Slis/WishSlice"

const myStore = configureStore ({
    reducer:{
         category:categoryReducer,
         products:productReducer,
         Wishlist :wishReducer,
    },
  
})

export default myStore