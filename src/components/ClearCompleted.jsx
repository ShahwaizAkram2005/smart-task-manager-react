import React, { useContext } from 'react'
import TodoContext from '../context/TodoContext'

function ClearCompleted() {
  const { clearCompleted, todos } = useContext(TodoContext)

  const hasCompleted = todos.some(todo => todo.completed)

  if (!hasCompleted) return null

  return (
    <div className="flex justify-center my-4">
      <button
        onClick={clearCompleted}
        className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
      >
        Clear Completed
      </button>
    </div>
  )
}

export default ClearCompleted
