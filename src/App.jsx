import React, { useContext } from 'react'
import TodoInput from './components/TodoInput'
import TodoItem from './components/TodoItem'

import TodoContext from './context/TodoContext'
import FilterBar from './components/Filterbar'
import ClearCompleted from './components/ClearCompleted'

function App() {
  const { filteredTodos } = useContext(TodoContext)

  return (
    <div className="min-h-screen bg-gray-100">
      <h1 className="text-center text-white text-3xl font-bold bg-blue-600 p-4">
        Smart Task Manager
      </h1>

      <TodoInput />
      <FilterBar/>
      <ClearCompleted/>

      <div className="max-w-2xl mx-auto px-4 flex flex-col gap-3">
        {filteredTodos.length === 0 ? (
          <p className="text-center text-gray-500 mt-6">
            No tasks found
          </p>
        ) : (
          filteredTodos.map(todo => (
            <TodoItem key={todo.id} todo={todo} />
          ))
        )}
      </div>
    </div>
  )
}

export default App
