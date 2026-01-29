import React, { useEffect, useMemo, useState } from 'react'
import TodoContext from './TodoContext'
import {
    getTodosFromStorage,
    saveTodosToStorage
} from '../utilities/localStorage'

function TodoProvider({ children }) {
    const [todos, setTodos] = useState([])
    const [filter, setFilter] = useState('all')

    // Load from localStorage
    useEffect(() => {
        setTodos(getTodosFromStorage())
    }, [])

    // Persist to localStorage
    useEffect(() => {
        saveTodosToStorage(todos)
    }, [todos])

    const addTodo = (text) => {
        console.log('Adding todo:', text)
        setTodos(prev => [
            ...prev,
            {
                id: Date.now(),
                text,
                completed: false
            }
        ])
    }

    const deleteTodo = (id) => {
        setTodos(prev => prev.filter(todo => todo.id !== id))
    }

    const toggleTodo = (id) => {
        setTodos(prev =>
            prev.map(todo =>
                todo.id === id
                    ? { ...todo, completed: !todo.completed }
                    : todo
            )
        )
    }
    // ADD below toggleTodo

    const editTodo = (id, newText) => {
        setTodos(prev =>
            prev.map(todo =>
                todo.id === id
                    ? { ...todo, text: newText }
                    : todo
            )
        )
    }

    const clearCompleted = () => {
        setTodos(prev => prev.filter(todo => !todo.completed))
    }


    // 🔥 DERIVED STATE (IMPORTANT)
    const filteredTodos = useMemo(() => {
        switch (filter) {
            case 'completed':
                return todos.filter(todo => todo.completed)
            case 'active':
                return todos.filter(todo => !todo.completed)
            default:
                return todos
        }
    }, [todos, filter])

    return (
        <TodoContext.Provider
            value={{
                todos,
                filter,
                filteredTodos,
                setFilter,
                addTodo,
                deleteTodo,
                toggleTodo,
                editTodo,
                clearCompleted
            }}
        >
            {children}
        </TodoContext.Provider>
    )
}

export default TodoProvider
