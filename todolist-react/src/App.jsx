import FilterTabs from './components/todo/FilterTabs'
import TodoForm from './components/todo/TodoForm'
import TodoList from './components/todo/TodoList'
import WeekNavigator from './components/todo/WeekNavigator'
import { useTodos } from './hooks/useTodos'

function App() {
  const {
    selectedDate,
    currentFilter,
    message,
    filteredTodos,
    weekDates,
    todoCountsByDate,
    moveWeek,
    selectDate,
    addTodo,
    updateTodo,
    toggleTodoComplete,
    deleteTodo,
    changeTodoFilter,
  } = useTodos()

  return (
    <main className="todo-app">
      <section className="todo-card" aria-labelledby="app-title">
        <h1 id="app-title" className="app-title">
          Todo App
        </h1>
        <p className="app-description">
          날짜별로 오늘 해야 할 일을 정리해보세요.
        </p>

        <WeekNavigator
          weekDates={weekDates}
          selectedDate={selectedDate}
          todoCountsByDate={todoCountsByDate}
          onMoveWeek={moveWeek}
          onSelectDate={selectDate}
        />

        <TodoForm onAddTodo={addTodo} />

        <p className="message-text" role="status" aria-live="polite">
          {message}
        </p>

        <FilterTabs
          currentFilter={currentFilter}
          onChangeFilter={changeTodoFilter}
        />

        <TodoList
          todos={filteredTodos}
          onUpdateTodo={updateTodo}
          onToggleComplete={toggleTodoComplete}
          onDeleteTodo={deleteTodo}
        />
      </section>
    </main>
  )
}

export default App
