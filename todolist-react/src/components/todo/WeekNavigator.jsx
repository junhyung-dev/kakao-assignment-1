import { formatDateKey } from '../../utils/date'

const DAY_LABELS = ['일', '월', '화', '수', '목', '금', '토']

function WeekNavigator({
  weekDates,
  selectedDate,
  todoCountsByDate,
  onMoveWeek,
  onSelectDate,
}) {
  const todayKey = formatDateKey(new Date())
  const selectedDateKey = formatDateKey(selectedDate)
  const weekStartLabel = weekDates[0] ? formatDateKey(weekDates[0]) : ''
  const weekEndLabel = weekDates[6] ? formatDateKey(weekDates[6]) : ''

  return (
    <section className="week-navigation" aria-label="주간 Todo 날짜 선택">
      <div className="week-navigation-header">
        <button
          className="date-button"
          type="button"
          onClick={() => onMoveWeek(-1)}
        >
          이전 주
        </button>

        <p className="week-title">
          {weekStartLabel} ~ {weekEndLabel}
        </p>

        <button
          className="date-button"
          type="button"
          onClick={() => onMoveWeek(1)}
        >
          다음 주
        </button>
      </div>

      <div className="week-date-list">
        {weekDates.map((date) => {
          const dateKey = formatDateKey(date)
          const todoCount = todoCountsByDate[dateKey] || 0
          const isToday = dateKey === todayKey
          const isSelected = dateKey === selectedDateKey

          return (
            <button
              key={dateKey}
              className={`week-date-button ${isToday ? 'today' : ''} ${
                isSelected ? 'selected' : ''
              }`}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onSelectDate(date)}
            >
              <span className="week-date-day">{DAY_LABELS[date.getDay()]}</span>
              <span className="week-date-number">{date.getDate()}</span>
              <span className="week-date-count">{todoCount}개</span>
            </button>
          )
        })}
      </div>
    </section>
  )
}

export default WeekNavigator
