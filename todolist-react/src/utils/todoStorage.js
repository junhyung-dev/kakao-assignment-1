const TODO_STORAGE_KEY = 'vanilla-js-todos'

export function loadTodos() {
  const savedTodos = localStorage.getItem(TODO_STORAGE_KEY)

  if (savedTodos === null) {
    return []
  }

  try {
    const parsedTodos = JSON.parse(savedTodos)
    return Array.isArray(parsedTodos) ? parsedTodos : []
  } catch {
    return []
  }
}

export function saveTodos(todos) {
  localStorage.setItem(TODO_STORAGE_KEY, JSON.stringify(todos))
}
