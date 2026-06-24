// ── 날짜 유틸리티 ──

/** "YYYY-MM-DD" 형식의 날짜 키를 반환합니다. */
export function formatDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/** 한국어 표시용 날짜 문자열을 반환합니다. */
export function formatDisplayDate(date: Date): string {
  return date.toLocaleDateString("ko-KR", {
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: "long",
  });
}

/** 주어진 날짜가 속한 주의 시작일(일요일)을 반환합니다. */
export function getWeekStartDate(date: Date): Date {
  const weekStartDate = new Date(date);
  const day = weekStartDate.getDay();
  weekStartDate.setDate(weekStartDate.getDate() - day);
  weekStartDate.setHours(0, 0, 0, 0);
  return weekStartDate;
}

/** 주 시작일부터 7일간의 날짜 배열을 반환합니다. */
export function getWeekDates(weekStartDate: Date): Date[] {
  const weekDates: Date[] = [];
  for (let i = 0; i < 7; i++) {
    const date = new Date(weekStartDate);
    date.setDate(weekStartDate.getDate() + i);
    weekDates.push(date);
  }
  return weekDates;
}

// ── 중요도 유틸리티 ──

interface ImportanceInfo {
  label: string;
  className: string;
}

const IMPORTANCE_INFO: Record<string, ImportanceInfo> = {
  "very-important": { label: "매우중요", className: "very-important" },
  important: { label: "중요", className: "important" },
  "not-important": { label: "별로 안중요", className: "not-important" },
};

export function getImportanceInfo(
  importance: string = "not-important"
): ImportanceInfo {
  return IMPORTANCE_INFO[importance] || IMPORTANCE_INFO["not-important"];
}

export const IMPORTANCE_OPTIONS = [
  { value: "very-important", label: "매우중요" },
  { value: "important", label: "중요" },
  { value: "not-important", label: "별로 안중요" },
] as const;

export const DAY_LABELS = ["일", "월", "화", "수", "목", "금", "토"] as const;
