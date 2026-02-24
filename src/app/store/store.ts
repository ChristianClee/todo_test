import { configureStore } from '@reduxjs/toolkit'
import { pageTodoSlice } from '@/app/store/pageTodo/pageTodoSlice'

export const store = configureStore({
  reducer: {
    pageTodoSlice: pageTodoSlice.reducer
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch