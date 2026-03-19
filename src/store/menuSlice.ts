import {createSlice, createAsyncThunk} from '@reduxjs/toolkit'
import { FoodItem } from './orderSlice';

export const fetchMenu = createAsyncThunk('menu/fetchMenu', 
    async ()=> {
        const res = await fetch('https://69bbf43a0915748735bac3f1.mockapi.io/api/menu'); 
        return res.json()
    }
)

export interface MenuState {
    items: Array<FoodItem>,
    status: 'idle' | 'loading' | 'success' | 'fail'
    error: string | undefined
}

const initialState: MenuState = {
    items: [],
    status: 'idle',
    error: undefined
}

const menuSlice = createSlice({
    name: 'menu',
    initialState,
    reducers: {},
    extraReducers: (builder) => builder
    .addCase(fetchMenu.pending, (state) => {
        state.status = 'loading'
    })
    .addCase(fetchMenu.fulfilled, (state, action) => {
        state.status = 'success'
        state.items = action.payload
    })
    .addCase(fetchMenu.rejected, (state, action) => {
        state.status='fail'
        state.error = action.error.message
    })
})

export default menuSlice.reducer