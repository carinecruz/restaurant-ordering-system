import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface AddOnItem {
    id: string;
    name: string;
    price: number;
}

interface OrderItem {
    id: string;
    name: string;
    itemPrice: number;
    totalPrice: number;
    quantity: number;
    addOn?: AddOnItem
}

interface OrderState {
    cart: Array<OrderItem>;
    total: number
}

const initialState: OrderState  = {
    cart: [],
    total: 0
}

const orderSlice = createSlice({
    name: 'order',
    initialState,
    reducers: {
        //update logic
        addItem: (state, {payload}: PayloadAction<OrderItem>) => {
            state.cart.push(payload)
            state.total += payload.totalPrice
        },
        clearCart: (state) => {
            state.cart = [];
            state.total = 0;
        }

    }
})

export const {addItem, clearCart} = orderSlice.actions
export default orderSlice.reducer