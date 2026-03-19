import { configureStore} from "@reduxjs/toolkit";
import orderReducer from './orderSlice'
import menuReducer from './menuSlice'

export const store = configureStore({
    reducer: {
        order: orderReducer,
        menu: menuReducer
    }
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch