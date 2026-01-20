import {createSlice} from "@reduxjs/toolkit"


export const CounterSlice = createSlice({
    name:"quantity", 
    initialState:{
        value: 1,
    },

    reducers:{
        incress : (state) =>{
            state.value +=1 
        }, 
        decress :(state) =>{
            if(state.value > 1){
                state.value -=1 
            }
        } 
    }

})


export const {incress , decress} = CounterSlice.actions ; 

export default CounterSlice.reducer