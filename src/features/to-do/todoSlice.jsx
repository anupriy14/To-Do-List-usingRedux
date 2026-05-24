import { createSlice } from '@reduxjs/toolkit';
const initialState = {
    todos: []
}

export const todoSlice = createSlice({
    name: 'todos',
    initialState,
    reducers: {
        addTodo: (state, action) => {
            // Push a new todo object with a unique ID and the text from payload
            state.todos.push({
                id: Date.now(),
                text: action.payload
            })
        },
        updateTodo: (state, action) => {
            const { id, text } = action.payload;

            const existingTodo = state.todos.find((item) => item.id === id);

            if (existingTodo) {
                existingTodo.text = text;
            }
        },
        removeTodo: (state, action) => {
            // Keep everything EXCEPT the item that matches the payload ID
            state.todos = state.todos.filter((item) => item.id !== action.payload)
        },
    }
})

export const { addTodo, updateTodo, removeTodo } = todoSlice.actions
export default todoSlice.reducer