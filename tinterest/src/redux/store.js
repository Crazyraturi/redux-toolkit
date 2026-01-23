import { configureStore } from "@reduxjs/toolkit";
import searchReducer  from "./features/searchSlice.js";
// import { collectionReducer } from "./features/collectionSlice.js";

export default configureStore({
    reducer: {
        search: searchReducer,
        // collection:collectionReducer
  },
});
