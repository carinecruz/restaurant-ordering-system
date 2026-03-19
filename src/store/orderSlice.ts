import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface FoodItem {
    id: string;
    name: string;
    category: string;
    price: number;
    description: string;
    addOn: Array<{
        name: string;
        price: number;
    }>
}

interface State {
    cart: Array<FoodItem>;
    total: number
}

const initialState: State  = {
    cart: [],
    total: 0
}

const orderSlice = createSlice({
    name: 'order',
    initialState,
    reducers: {
        //update logic
        addItem: (state, {payload}: PayloadAction<FoodItem>) => {
            state.cart.push(payload)
            state.total += payload.price
        },
        //update logic
        // removeItem: (state,action: PayloadAction<FoodItem>) => {
        //     state.cart = state.cart.filter(item => item.id !== action.payload)
        // },
        //update logic
        clearCart: (state) => {
            state.cart = [];
            state.total = 0;
        }

    }
})

export const {addItem, clearCart} = orderSlice.actions
export default orderSlice.reducer