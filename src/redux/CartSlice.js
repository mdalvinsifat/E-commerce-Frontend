import {createSlice} from "@reduxjs/toolkit"


export const CartSlice =createSlice({

    name :"cart", 
    initialState :{
        items:[],
    },

    reducers:{
        addtoCart : (state, action) => {
            const exit = state.items.find(item => item.id === action.payload.id)

            if(!exit)
            {
                state.items.push(action.payload)
            }
        }, 


        removeCart :(state, action) =>{
            state.items = state.items.filter(item => item.id !== action.payload)
        }

      
    }
})


export const {addtoCart, removeCart} = CartSlice.actions

export default CartSlice.reducer