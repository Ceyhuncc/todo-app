import './App.css'
import { useSelector, useDispatch } from 'react-redux'
import { addTodo, deleteTodo, toggleTodo } from './slices/todoSlice'
import { useState } from 'react'

function App() {
  const [inputValue,setInputValue] = useState()
  const todos = useSelector((state) => state.todo.todos)
  const dispatch = useDispatch()

  const handleAdd = () => {
    if(inputValue.length === 0) return;
    dispatch(addTodo(inputValue));
    setInputValue("");
  }

  return (
     <div class="min-h-screen bg-blue-100 flex items-center justify-center font-sans">

  <div class="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden">

    <div class="bg-blue-600 p-6 text-center">
      <h1 class="text-2xl font-bold text-white">Yapılacaklar</h1>
    </div>

    <div class="p-6">
      
      <div class="flex gap-2 mb-6">
        <input 
          type="text" 
          class="flex-1 border border-gray-300 rounded-lg px-4 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
          placeholder="Yeni görev ekle..."
          value={inputValue}
          onChange={(e)=> setInputValue(e.target.value)}
        />
        <button class="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors" onClick={() => handleAdd()}> 
          Ekle
        </button>
      </div>

      <ul className="space-y-3">
            {todos.map((todo) => (
              <li key={todo.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg group hover:bg-blue-50 transition-colors cursor-pointer">
                <div className="flex items-center gap-3">
                  <input 
                    type="checkbox" 
                    className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500 cursor-pointer"
                    checked={todo.completed}
                    onChange= {() => dispatch(toggleTodo(todo.id))}
                  />
                  <span className={`text-gray-700 group-hover:text-blue-700 ${todo.completed ? 'line-through text-gray-400' : ''}`}>
                    {todo.text}
                  </span>
                </div>
                <button className="text-gray-400 hover:text-red-500 transition-colors" onClick={() => dispatch(deleteTodo(todo.id))}>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </li>
            ))}
            {todos.length === 0 && (
                <p className="text-center text-gray-400 text-sm">Henüz bir görev eklenmedi.</p>
            )}
          </ul>

    </div>
  </div>
</div>
  )
}

export default App
