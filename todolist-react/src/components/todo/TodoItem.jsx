import { useState } from 'react'
import { getImportanceInfo } from '../../utils/importance'

function TodoItem({ todo, onUpdateTodo, onToggleComplete, onDeleteTodo }) {
  // isEditing: 이 Todo 항목이 보기 모드인지 인라인 수정 모드인지 결정합니다.
  const [isEditing, setIsEditing] = useState(false)
  // editText: 수정 입력창에서 임시로 작성 중인 Todo 내용입니다.
  const [editText, setEditText] = useState(todo.text)
  const importanceInfo = getImportanceInfo(todo.importance)

  const startEditing = () => {
    setEditText(todo.text)
    setIsEditing(true)
  }

  const cancelEditing = () => {
    setEditText(todo.text)
    setIsEditing(false)
  }

  const saveEditing = () => {
    const isUpdated = onUpdateTodo(todo.id, editText)

    if (isUpdated) {
      setIsEditing(false)
    }
  }

  const handleEditKeyDown = (event) => {
    if (event.key === 'Enter') {
      saveEditing()
    }

    if (event.key === 'Escape') {
      cancelEditing()
    }
  }

  return (
    <li className="todo-item">
      <div className="todo-content">
        <div className="todo-header">
          <span className={`importance-tag ${importanceInfo.className}`}>
            {importanceInfo.label}
          </span>
        </div>

        {isEditing ? (
          <input
            className="todo-edit-input"
            type="text"
            value={editText}
            autoFocus
            onChange={(event) => setEditText(event.target.value)}
            onKeyDown={handleEditKeyDown}
          />
        ) : (
          <span className={`todo-text ${todo.isCompleted ? 'completed' : ''}`}>
            {todo.text}
          </span>
        )}
      </div>

      <div className="todo-actions">
        {isEditing ? (
          <>
            <button
              className="action-button save-button"
              type="button"
              onClick={saveEditing}
            >
              저장
            </button>
            <button
              className="action-button cancel-button"
              type="button"
              onClick={cancelEditing}
            >
              취소
            </button>
          </>
        ) : (
          <>
            <button
              className="action-button edit-button"
              type="button"
              onClick={startEditing}
            >
              수정
            </button>
            <button
              className="action-button complete-button"
              type="button"
              onClick={() => onToggleComplete(todo.id)}
            >
              {todo.isCompleted ? '취소' : '완료'}
            </button>
            <button
              className="action-button delete-button"
              type="button"
              onClick={() => onDeleteTodo(todo.id)}
            >
              삭제
            </button>
          </>
        )}
      </div>
    </li>
  )
}

export default TodoItem
