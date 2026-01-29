import React, { useContext } from 'react'
import TodoContext from '../context/TodoContext'

const filters = ['all', 'active', 'completed']

function FilterBar() {
  const { filter, setFilter } = useContext(TodoContext)

  return (
    <div className="flex justify-center gap-2 my-4">
      {filters.map(item => (
        <button
          key={item}
          onClick={() => setFilter(item)}
          className={`px-4 py-2 rounded-lg capitalize transition ${
            filter === item
              ? 'bg-blue-600 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          {item}
        </button>
      ))}
    </div>
  )
}

export default FilterBar
