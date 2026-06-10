import { useState } from 'react'

const IMPORTANCE_OPTIONS = [
  { value: 'very-important', label: '매우중요' },
  { value: 'important', label: '중요' },
  { value: 'not-important', label: '별로 안중요' },
]

function TodoForm({ onAddTodo }) {
  const [todoText, setTodoText] = useState('')
  const [importance, setImportance] = useState('very-important')

  const handleSubmit = (event) => {
    event.preventDefault()

    const isCreated = onAddTodo({
      text: todoText,
      importance,
    })

    if (isCreated) {
      setTodoText('')
      setImportance('very-important')
    }
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        className="todo-input"
        type="text"
        value={todoText}
        placeholder="할 일을 입력하세요"
        onChange={(event) => setTodoText(event.target.value)}
      />

      <select
        className="importance-select"
        value={importance}
        onChange={(event) => setImportance(event.target.value)}
        aria-label="중요도"
      >
        {IMPORTANCE_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      <button className="add-button" type="submit">
        추가
      </button>
    </form>
  )
}

export default TodoForm
