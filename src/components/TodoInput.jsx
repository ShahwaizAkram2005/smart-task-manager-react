import React, { useContext, useState } from 'react'
import TodoContext from '../context/TodoContext'

function TodoInput() {
  const { addTodo } = useContext(TodoContext)
  const [task, setTask] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!task.trim()) return

    addTodo(task)      // 🔥 THIS WAS MISSING
    setTask('')
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full flex gap-2 p-4 max-w-2xl mx-auto"
    >
      <input
        type="text"
        placeholder="Enter a new task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        className="flex-1 border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
      />

      <button
        type="submit"
        className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 active:scale-95 transition"
      >
        Add
      </button>
    </form>
  )
}

export default TodoInput
