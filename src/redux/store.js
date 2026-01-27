import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./CounterSlice"
import CartReducers from "./CartSlice"

import { persistReducer , persistStore } from "redux-persist";
import storage from "redux-persist/lib/storage"





const persistConfig = {
    key : "root",
    storage
}

const persistadCart = persistReducer(persistConfig, CartReducers)
const persistadCount= persistReducer(persistConfig, counterReducer)


export const store = configureStore({

    reducer:{
            count : persistadCount, 
            cart : persistadCart
    },


    middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
       serializableCheck: false,
    })


})


export const persistor = persistStore(store)



