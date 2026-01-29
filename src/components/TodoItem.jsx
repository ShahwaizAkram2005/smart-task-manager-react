import React, { useContext, useState } from 'react'
import { Pencil, Trash2, Check, X } from 'lucide-react'
import TodoContext from '../context/TodoContext'

function TodoItem({ todo }) {
  const { toggleTodo, deleteTodo, editTodo } = useContext(TodoContext)
  const [isEditing, setIsEditing] = useState(false)
  const [editedText, setEditedText] = useState(todo.text)

  const handleSave = () => {
    if (!editedText.trim()) return
    editTodo(todo.id, editedText)
    setIsEditing(false)
  }

  return (
    <div className="flex justify-between items-center bg-white p-4 rounded-lg shadow">
      <div className="flex items-center gap-3 flex-1">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => toggleTodo(todo.id)}
          className="w-5 h-5 accent-blue-600"
        />

        {isEditing ? (
          <input
            value={editedText}
            onChange={(e) => setEditedText(e.target.value)}
            className="border px-2 py-1 rounded w-full"
            autoFocus
          />
        ) : (
          <p className={`flex-1 ${
            todo.completed ? 'line-through text-gray-400' : ''
          }`}>
            {todo.text}
          </p>
        )}
      </div>

      <div className="flex items-center gap-3 text-gray-500">
        {isEditing ? (
          <>
            <Check
              size={18}
              className="cursor-pointer text-green-600"
              onClick={handleSave}
            />
            <X
              size={18}
              className="cursor-pointer text-red-600"
              onClick={() => {
                setIsEditing(false)
                setEditedText(todo.text)
              }}
            />
          </>
        ) : (
          <>
            <Pencil
              size={18}
              className="cursor-pointer hover:text-blue-600"
              onClick={() => setIsEditing(true)}
            />
            <Trash2
              size={18}
              className="cursor-pointer hover:text-red-600"
              onClick={() => deleteTodo(todo.id)}
            />
          </>
        )}
      </div>
    </div>
  )
}

export default TodoItem
