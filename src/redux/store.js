import { configureStore } from '@reduxjs/toolkit'
import todoReducer from '../features/to-do/todoSlice'

// Add the "export" keyword right here!
export const store = configureStore({
  reducer: {
    todos: todoReducer
  },
})