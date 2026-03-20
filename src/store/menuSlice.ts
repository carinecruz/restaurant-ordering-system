import {createSlice, createAsyncThunk, PayloadAction} from '@reduxjs/toolkit'

export const fetchMenu = createAsyncThunk('menu/fetchMenu', 
    async ()=> {
        const res = await fetch('https://69bbf43a0915748735bac3f1.mockapi.io/api/menu'); 
        return res.json()
    }
)

export interface FoodItem {
    id: string;
    name: string;
    category: string;
    price: number;
    description: string;
    image: string;
    addOn: Array<{
        name: string;
        price: number;
    }>
}

export type MenuList = Record<string, Array<FoodItem>>

export interface MenuState {
    items: MenuList,
    status: 'idle' | 'loading' | 'success' | 'fail'
    error: string | undefined
}

const initialState: MenuState = {
    items: {},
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
    .addCase(fetchMenu.fulfilled, (state, {payload}: PayloadAction<Array<FoodItem>>) => {
        state.status = 'success'

        state.items = payload.reduce((acc, curr)=>{
    
            return {
                ...acc,
                [curr.category as string]: [...(acc[curr.category]??[]), curr]
            }
        },{} as Record<string, Array<FoodItem>>)

        // state.items = payload
    })
    .addCase(fetchMenu.rejected, (state, action) => {
        state.status='fail'
        state.error = action.error.message
    })
})

export default menuSlice.reducer