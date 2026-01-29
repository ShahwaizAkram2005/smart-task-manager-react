import { createContext } from "react";

const TodoContext = createContext({
  todos: [],
  filter: 'all',
  filteredTodos: [],
  setFilter: () => {},
  addTodo: () => {},
  deleteTodo: () => {},
  toggleTodo: () => {},
  editTodo: () => {},
  clearCompleted: () => {},
});

export default TodoContext;
