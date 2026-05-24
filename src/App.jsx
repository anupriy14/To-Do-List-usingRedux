import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { addTodo, removeTodo, updateTodo } from './features/to-do/todoSlice'

export default function App() {
  const [text, setText] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [editText, setEditText] = useState('')
  
  const todos = useSelector((state) => state.todos.todos)
  const dispatch = useDispatch()

  const handleSubmit = (e) => {
    e.preventDefault() 
    if (text.trim() === '') return
    dispatch(addTodo(text))
    setText('')
  }

  const startEditing = (id, currentText) => {
    setEditingId(id)
    setEditText(currentText)
  }

  const handleSaveUpdate = (id) => {
    if (editText.trim() === '') return
    
    dispatch(updateTodo({ id, text: editText }))
    setEditingId(null)
    setEditText('')
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 font-sans antialiased">
      <div className="max-w-md mx-auto bg-white rounded-2xl shadow-sm border border-slate-100 p-6 sm:p-8">
        
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Task Manager</h2>
          <p className="text-sm text-slate-500 mt-1">Keep track of your daily coding goals.</p>
        </div>

        <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
          <input 
            type="text"
            value={text} 
            onChange={(e) => setText(e.target.value)} 
            placeholder="What needs to be done?" 
            className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 placeholder-slate-400 text-sm focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all duration-200"
          />
          <button 
            type="submit"
            className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-sm rounded-xl transition-colors duration-200 active:scale-[0.98] shadow-sm shadow-indigo-100"
          >
            Add Task
          </button>
        </form>

        <div className="space-y-2">
          {todos.length === 0 ? (
            <div className="text-center py-8 px-4 border-2 border-dashed border-slate-100 rounded-xl">
              <p className="text-sm font-medium text-slate-400">All caught up!</p>
              <p className="text-xs text-slate-400 mt-0.5">Add a task above to get started.</p>
            </div>
          ) : (
            todos.map((todo) => (
              <div 
                key={todo.id} 
                className="flex items-center justify-between p-4 bg-slate-50 border border-slate-100 rounded-xl hover:border-slate-200 transition-colors duration-150 group"
              >
                {editingId === todo.id ? (
                  <div className="flex items-center gap-2 w-full">
                    <input 
                      type="text"
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      className="flex-1 px-3 py-1.5 bg-white border border-slate-300 text-sm rounded-lg text-slate-800 focus:outline-none focus:border-indigo-500"
                      autoFocus
                    />
                    <button 
                      onClick={() => handleSaveUpdate(todo.id)}
                      className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-xs rounded-lg transition-colors"
                    >
                      Save
                    </button>
                    <button 
                      onClick={() => setEditingId(null)}
                      className="px-3 py-1.5 bg-slate-200 hover:bg-slate-300 text-slate-600 font-medium text-xs rounded-lg transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <>
                    <span className="text-sm font-medium text-black break-all pr-4">
                      {todo.text}
                    </span>
                    
                    
                    <div className="flex items-center gap-1 opacity-100 sm:opacity-0 group-hover:opacity-100 transition-opacity duration-150">
                      <button 
                        onClick={() => startEditing(todo.id, todo.text)}
                        className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all"
                        aria-label="Edit task"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                          <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L6.832 19.82a4.5 4.5 0 0 1-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 0 1 1.13-1.897L16.863 4.487Zm0 0L19.5 7.125" />
                        </svg>
                      </button>
                      <button 
                        onClick={() => dispatch(removeTodo(todo.id))}
                        className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all"
                        aria-label="Delete task"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                        </svg>
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  )
}