const TODO_KEY = 'todos'

export const getTodosFromStorage = () => {
  try {
    const data = localStorage.getItem(TODO_KEY)
    return data ? JSON.parse(data) : []
  } catch (error) {
    console.error('Error reading todos from localStorage', error)
    return []
  }
}

export const saveTodosToStorage = (todos) => {
  try {
    localStorage.setItem(TODO_KEY, JSON.stringify(todos))
  } catch (error) {
    console.error('Error saving todos to localStorage', error)
  }
}
