import { formatDisplayDate } from '../../utils/date'

function DateNavigator({ selectedDate, onMoveDate }) {
  return (
    <div className="date-navigation">
      <button
        className="date-button"
        type="button"
        onClick={() => onMoveDate(-1)}
      >
        이전
      </button>

      <p className="selected-date-text">{formatDisplayDate(selectedDate)}</p>

      <button
        className="date-button"
        type="button"
        onClick={() => onMoveDate(1)}
      >
        다음
      </button>
    </div>
  )
}

export default DateNavigator
