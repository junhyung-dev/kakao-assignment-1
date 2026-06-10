import { useEffect, useMemo, useState } from 'react'
import { formatDateKey, getWeekStartDate, getWeekDates } from '../utils/date'
import { loadTodos, saveTodos } from '../utils/todoStorage'

const DEFAULT_IMPORTANCE = 'very-important'
const WEEK_START_DATE_STORAGE_KEY = 'react-todo-week-start-date'

function loadWeekStartDate() {
  const savedWeekStartDate = localStorage.getItem(WEEK_START_DATE_STORAGE_KEY)

  if (savedWeekStartDate === null) {
    return getWeekStartDate(new Date())
  }

  const parsedWeekStartDate = new Date(savedWeekStartDate)

  if (Number.isNaN(parsedWeekStartDate.getTime())) {
    return getWeekStartDate(new Date())
  }

  return getWeekStartDate(parsedWeekStartDate)
}

export function useTodos() {
  // todos: 전체 Todo 데이터 목록입니다.
  const [todos, setTodos] = useState(() => loadTodos())
  // selectedDate: 현재 화면에서 보고 있는 날짜입니다.
  const [selectedDate, setSelectedDate] = useState(() => new Date())
  // currentFilter: 전체, 진행 중, 완료 목록 중 어떤 목록을 보여줄지 관리합니다.
  const [currentFilter, setCurrentFilter] = useState('all')
  // message: 빈 입력, 수정 오류 같은 사용자 안내 메시지입니다.
  const [message, setMessage] = useState('')

  const selectedDateKey = formatDateKey(selectedDate)

  // weekStartDate: 현재값(현재 선택된 주의 시작 날짜), setWeekStartDate: 현재값을 바꾸는 함수, getWeekStartDate: 주의 시작을 게산해서 반환
  // 흐름: weekStartDate라는 상태를 만든다 -> 초기값은 오늘 기준으로 이번 주의 시작 날짜 계산값 -> 나중에 주를 이동한다면, setWeekStartDate로 값을 바꾼다.
  const [weekStartDate, setWeekStartDate] = useState(() => loadWeekStartDate())

  useEffect(() => {
    saveTodos(todos)
  }, [todos])

  useEffect(() => {
    localStorage.setItem(
      WEEK_START_DATE_STORAGE_KEY,
      weekStartDate.toISOString(),
    )
  }, [weekStartDate])

  const filteredTodos = useMemo(() => {
    return todos.filter((todo) => {
      const matchesDate = todo.date === selectedDateKey
      const matchesFilter =
        currentFilter === 'all' ||
        (currentFilter === 'active' && !todo.isCompleted) ||
        (currentFilter === 'completed' && todo.isCompleted)

      return matchesDate && matchesFilter
    })
  }, [currentFilter, selectedDateKey, todos])

  const commitTodos = (nextTodos) => {
    setTodos(nextTodos)
  }

  const addTodo = ({ text, importance = DEFAULT_IMPORTANCE }) => {
    const trimmedText = text.trim()

    if (trimmedText === '') {
      setMessage('할 일을 입력해주세요.')
      return false
    }

    const newTodo = {
      id: Date.now(),
      text: trimmedText,
      isCompleted: false,
      date: selectedDateKey,
      importance,
    }

    commitTodos([...todos, newTodo])
    setMessage('')
    return true
  }

  const updateTodo = (todoId, nextText) => {
    const trimmedText = nextText.trim()

    if (trimmedText === '') {
      setMessage('수정할 내용을 입력해주세요.')
      return false
    }

    const nextTodos = todos.map((todo) => {
      if (todo.id !== todoId) {
        return todo
      }

      return {
        ...todo,
        text: trimmedText,
      }
    })

    commitTodos(nextTodos)
    setMessage('')
    return true
  }

  const toggleTodoComplete = (todoId) => {
    const nextTodos = todos.map((todo) => {
      if (todo.id !== todoId) {
        return todo
      }

      return {
        ...todo,
        isCompleted: !todo.isCompleted,
      }
    })

    commitTodos(nextTodos)
    setMessage('')
  }

  const deleteTodo = (todoId) => {
    const nextTodos = todos.filter((todo) => todo.id !== todoId)

    commitTodos(nextTodos)
    setMessage('')
  }

  const moveSelectedDate = (amount) => {
    setSelectedDate((currentDate) => {
      const nextDate = new Date(currentDate)
      nextDate.setDate(nextDate.getDate() + amount)
      return nextDate
    })
    setMessage('')
  }

  // 주 이동 함수 (amount:1 -> 다음 주, -1 -> 이전 주)
  const moveWeek = (amount) => {
    setWeekStartDate((currentWeekStartDate) => {
      const nextWeekStartDate = new Date(currentWeekStartDate)
      nextWeekStartDate.setDate(currentWeekStartDate.getDate() + amount * 7)
      return nextWeekStartDate
    })
    setMessage('')
  }

  const selectDate = (date) => {
    setSelectedDate(new Date(date))
    setMessage('')
  }

  // getWeekDates: 한 주간의 날짜 리스트로 제공 함수
  const weekDates = useMemo(() => {
    return getWeekDates(weekStartDate)
  }, [weekStartDate])

  const todoCountsByDate = useMemo(() => {
    return weekDates.reduce((counts, date) => {
      const dateKey = formatDateKey(date)

      counts[dateKey] = todos.filter((todo) => todo.date === dateKey).length

      return counts
    }, {})
  }, [todos, weekDates])



  const changeTodoFilter = (filterType) => {
    setCurrentFilter(filterType)
  }

  return {
    todos,
    selectedDate,
    currentFilter,
    message,
    filteredTodos,
    weekStartDate,
    weekDates,
    todoCountsByDate,
    moveWeek,
    selectDate,
    setWeekStartDate,
    addTodo,
    updateTodo,
    toggleTodoComplete,
    deleteTodo,
    moveSelectedDate,
    changeTodoFilter,
  }
}
