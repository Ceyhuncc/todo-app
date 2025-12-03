import { createSlice } from '@reduxjs/toolkit'

export const todoSlice = createSlice({
  name: 'counter',
  initialState: {
    loading: false,
    todos: [],
  },
  reducers: {
    addTodo: (state,action) => {

      const newTodo = {
        id: Date.now(),
        text: action.payload,
        completed: false
      }
      state.todos.push(newTodo)
      console.log(state.todos)
    },

    toggleTodo: (state,action) => {
      const todo = state.todos.find((item)=> item.id === action.payload)

      if (todo){
        todo.completed = !todo.completed;
      }

    },
    deleteTodo: (state,action) => {
      state.todos = state.todos.filter((todo)=> todo.id !== action.payload)
    }
  },
})

// Action creators are generated for each case reducer function
export const { addTodo, toggleTodo, deleteTodo } = todoSlice.actions

export default todoSlice.reducer