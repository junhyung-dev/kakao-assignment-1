import TodoItem from './TodoItem'

function TodoList({ todos, onUpdateTodo, onToggleComplete, onDeleteTodo }) {
  if (todos.length === 0) {
    return <p className="empty-text">해당 날짜에 표시할 Todo가 없습니다.</p>
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onUpdateTodo={onUpdateTodo}
          onToggleComplete={onToggleComplete}
          onDeleteTodo={onDeleteTodo}
        />
      ))}
    </ul>
  )
}

export default TodoList
