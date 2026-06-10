export function formatDateKey(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

export function formatDisplayDate(date) {
  return date.toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'long',
  })
}

// getWeekStartDate 정의
// 주의 시작일을 구해서 반환한다.
export function getWeekStartDate(date){
  const weekStartDate = new Date(date)

  // getDay(): 요일을 숫자로 반환
  const day = weekStartDate.getDay()

  // 주의 시작일로 이동 (그 주의 일요일로)
  weekStartDate.setDate(weekStartDate.getDate() - day)
  weekStartDate.setHours(0,0,0,0)

  return weekStartDate

}

export function getWeekDates(weekStartDate){
  const weekDates = []

  //주의 시작일부터 한 주간의 배열을 만듦
  for(let index = 0; index < 7; index++){
    const date = new Date(weekStartDate)

    date.setDate(weekStartDate.getDate() + index)

    weekDates.push(date)
  }

  return weekDates

}