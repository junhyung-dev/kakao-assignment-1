"use client";

/**
 * Todo 목록 – Client Component
 *
 * Server Component(page.tsx)에서 initialTodos를 props로 받고,
 * 생성/수정/삭제는 fetch('/api/todos/...')를 통해 route.ts 프록시로 요청합니다.
 *
 * 흐름: 클라이언트 → fetch('/api/todos') → route.ts → FastAPI
 */

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import type { Todo } from "../types";
import {
  formatDateKey,
  getWeekStartDate,
  getWeekDates,
  getImportanceInfo,
  IMPORTANCE_OPTIONS,
  DAY_LABELS,
} from "../utils";

// ── 필터 상수 ──
const FILTERS = [
  { value: "all", label: "전체" },
  { value: "active", label: "진행 중" },
  { value: "completed", label: "완료" },
] as const;

type FilterType = (typeof FILTERS)[number]["value"];

// ── 메인 컴포넌트 ──
export default function TodoListClient({
  initialTodos,
}: {
  initialTodos: Todo[];
}) {
  const router = useRouter();
  const [todos, setTodos] = useState<Todo[]>(initialTodos);
  const [selectedDate, setSelectedDate] = useState(() => new Date());
  const [currentFilter, setCurrentFilter] = useState<FilterType>("all");
  const [message, setMessage] = useState("");
  const [weekStartDate, setWeekStartDate] = useState(() =>
    getWeekStartDate(new Date())
  );

  // 폼 상태
  const [todoText, setTodoText] = useState("");
  const [importance, setImportance] = useState("very-important");

  // 인라인 수정 상태
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editText, setEditText] = useState("");

  const selectedDateKey = formatDateKey(selectedDate);
  const todayKey = formatDateKey(new Date());
  const weekDates = useMemo(() => getWeekDates(weekStartDate), [weekStartDate]);

  // 선택된 날짜 + 필터에 맞는 Todo 목록
  const filteredTodos = useMemo(() => {
    return todos.filter((todo) => {
      const matchesDate = todo.date === selectedDateKey;
      const matchesFilter =
        currentFilter === "all" ||
        (currentFilter === "active" && !todo.isCompleted) ||
        (currentFilter === "completed" && todo.isCompleted);
      return matchesDate && matchesFilter;
    });
  }, [todos, selectedDateKey, currentFilter]);

  // 주간 날짜별 Todo 개수
  const todoCountsByDate = useMemo(() => {
    const counts: Record<string, number> = {};
    weekDates.forEach((date) => {
      const dateKey = formatDateKey(date);
      counts[dateKey] = todos.filter((todo) => todo.date === dateKey).length;
    });
    return counts;
  }, [todos, weekDates]);

  // ── CRUD 핸들러 (API 연동) ──

  const addTodo = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = todoText.trim();
    if (!trimmed) {
      setMessage("할 일을 입력해주세요.");
      return;
    }

    try {
      const res = await fetch("/api/todos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: trimmed,
          date: selectedDateKey,
          importance,
        }),
      });

      if (!res.ok) throw new Error("Todo 생성 실패");

      const newTodo: Todo = await res.json();
      setTodos((prev) => [...prev, newTodo]);
      setTodoText("");
      setImportance("very-important");
      setMessage("");
    } catch {
      setMessage("Todo 추가에 실패했습니다. 다시 시도해주세요.");
    }
  };

  const toggleComplete = async (id: number) => {
    try {
      const res = await fetch(`/api/todos/${id}`, {
        method: "PATCH",
      });

      if (!res.ok) throw new Error("토글 실패");

      const updated: Todo = await res.json();
      setTodos((prev) =>
        prev.map((t) => (t.id === id ? updated : t))
      );
      setMessage("");
    } catch {
      setMessage("상태 변경에 실패했습니다.");
    }
  };

  const deleteTodo = async (id: number) => {
    try {
      const res = await fetch(`/api/todos/${id}`, {
        method: "DELETE",
      });

      if (!res.ok) throw new Error("삭제 실패");

      setTodos((prev) => prev.filter((t) => t.id !== id));
      setMessage("");
    } catch {
      setMessage("삭제에 실패했습니다.");
    }
  };

  const startEditing = (todo: Todo) => {
    setEditingId(todo.id);
    setEditText(todo.text);
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditText("");
  };

  const saveEditing = async (id: number) => {
    const trimmed = editText.trim();
    if (!trimmed) {
      setMessage("수정할 내용을 입력해주세요.");
      return;
    }

    const todo = todos.find((t) => t.id === id);
    if (!todo) return;

    try {
      const res = await fetch(`/api/todos/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: trimmed,
          isCompleted: todo.isCompleted,
          date: todo.date,
          importance: todo.importance,
        }),
      });

      if (!res.ok) throw new Error("수정 실패");

      const updated: Todo = await res.json();
      setTodos((prev) => prev.map((t) => (t.id === id ? updated : t)));
      setEditingId(null);
      setEditText("");
      setMessage("");
    } catch {
      setMessage("수정에 실패했습니다.");
    }
  };

  // ── 주간 네비게이션 ──
  const moveWeek = (amount: number) => {
    setWeekStartDate((curr) => {
      const next = new Date(curr);
      next.setDate(curr.getDate() + amount * 7);
      return next;
    });
    setMessage("");
  };

  const selectDate = (date: Date) => {
    setSelectedDate(new Date(date));
    setMessage("");
  };

  const weekStartLabel = weekDates[0] ? formatDateKey(weekDates[0]) : "";
  const weekEndLabel = weekDates[6] ? formatDateKey(weekDates[6]) : "";

  return (
    <main className="min-h-screen flex justify-center items-start px-5 py-15">
      <section className="w-full max-w-[620px] bg-card p-8 rounded-[20px] shadow-[0_12px_30px_var(--color-primary-ring)]">
        {/* 헤더 */}
        <h1 className="text-[32px] font-bold text-primary m-0">Todo App</h1>
        <p className="mt-2 mb-6 text-text-secondary">
          날짜별로 오늘 해야 할 일을 정리해보세요.
        </p>

        {/* 주간 네비게이터 */}
        <section
          className="mb-5 p-3 rounded-2xl bg-primary-light"
          aria-label="주간 Todo 날짜 선택"
        >
          <div className="flex items-center justify-between gap-3 mb-3">
            <button
              className="px-3.5 py-2.5 border-none rounded-[10px] bg-card text-primary text-sm font-bold cursor-pointer hover:bg-primary hover:text-white transition-colors"
              type="button"
              onClick={() => moveWeek(-1)}
            >
              이전 주
            </button>
            <p className="m-0 text-text text-base font-bold text-center">
              {weekStartLabel} ~ {weekEndLabel}
            </p>
            <button
              className="px-3.5 py-2.5 border-none rounded-[10px] bg-card text-primary text-sm font-bold cursor-pointer hover:bg-primary hover:text-white transition-colors"
              type="button"
              onClick={() => moveWeek(1)}
            >
              다음 주
            </button>
          </div>

          <div className="grid grid-cols-7 gap-2">
            {weekDates.map((date) => {
              const dateKey = formatDateKey(date);
              const count = todoCountsByDate[dateKey] || 0;
              const isToday = dateKey === todayKey;
              const isSelected = dateKey === selectedDateKey;

              return (
                <button
                  key={dateKey}
                  type="button"
                  onClick={() => selectDate(date)}
                  aria-pressed={isSelected}
                  className={`min-h-[86px] flex flex-col items-center justify-center gap-1.5 py-2 px-1.5 rounded-xl cursor-pointer transition-all
                    ${
                      isSelected
                        ? "bg-primary text-white shadow-[0_6px_14px_var(--color-primary-shadow)]"
                        : isToday
                          ? "bg-card text-text-secondary border border-primary"
                          : "bg-card text-text-secondary border border-transparent hover:border-primary-border hover:text-primary"
                    }`}
                >
                  <span className="text-xs font-bold">
                    {DAY_LABELS[date.getDay()]}
                  </span>
                  <span className="text-xl font-bold leading-none">
                    {date.getDate()}
                  </span>
                  <span className="text-xs">{count}개</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Todo 추가 폼 */}
        <form className="flex gap-2.5" onSubmit={addTodo}>
          <input
            className="flex-1 min-w-0 px-4 py-3.5 border border-border rounded-xl text-[15px] outline-none focus:border-primary focus:shadow-[0_0_0_3px_var(--color-primary-ring)] transition-shadow"
            type="text"
            value={todoText}
            placeholder="할 일을 입력하세요"
            onChange={(e) => setTodoText(e.target.value)}
          />
          <select
            className="w-[130px] px-3 border border-border rounded-xl bg-card text-text text-sm font-bold outline-none focus:border-primary focus:shadow-[0_0_0_3px_var(--color-primary-ring)] transition-shadow"
            value={importance}
            onChange={(e) => setImportance(e.target.value)}
            aria-label="중요도"
          >
            {IMPORTANCE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          <button
            className="px-4.5 border-none rounded-xl bg-primary text-white text-[15px] font-bold cursor-pointer hover:bg-primary-dark transition-colors"
            type="submit"
          >
            추가
          </button>
        </form>

        {/* /todos/new 페이지 링크 */}
        <div className="mt-2 text-right">
          <Link
            href="/todos/new"
            className="text-sm text-primary hover:underline"
          >
            + 새 페이지에서 추가하기
          </Link>
        </div>

        {/* 메시지 */}
        <p
          className="min-h-[22px] my-3 text-sm text-error"
          role="status"
          aria-live="polite"
        >
          {message}
        </p>

        {/* 필터 탭 */}
        <div
          className="flex gap-2 mb-4 p-1.5 rounded-[14px] bg-primary-light"
          role="tablist"
          aria-label="Todo 필터"
        >
          {FILTERS.map((filter) => (
            <button
              key={filter.value}
              type="button"
              role="tab"
              aria-selected={currentFilter === filter.value}
              onClick={() => setCurrentFilter(filter.value)}
              className={`flex-1 py-2.5 px-3 border-none rounded-[10px] text-sm font-bold cursor-pointer transition-all
                ${
                  currentFilter === filter.value
                    ? "bg-primary text-white shadow-[0_6px_14px_var(--color-primary-shadow)]"
                    : "bg-transparent text-text-secondary hover:text-primary"
                }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Todo 목록 */}
        {filteredTodos.length === 0 ? (
          <p className="mt-6 text-text-muted text-sm text-center">
            해당 날짜에 표시할 Todo가 없습니다.
          </p>
        ) : (
          <ul className="list-none m-0 p-0">
            {filteredTodos.map((todo) => {
              const info = getImportanceInfo(todo.importance);
              const isEditing = editingId === todo.id;

              // 중요도 태그 색상 매핑
              const tagColors: Record<string, string> = {
                "very-important":
                  "bg-importance-very-bg text-importance-very-text",
                important: "bg-importance-bg text-importance-text",
                "not-important":
                  "bg-importance-not-bg text-importance-not-text",
              };

              return (
                <li
                  key={todo.id}
                  className="flex items-center justify-between gap-3 p-3.5 mt-2.5 border border-border-light rounded-[14px] bg-item-bg"
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1.5">
                      <span
                        className={`shrink-0 px-2 py-1 rounded-full text-xs font-bold ${tagColors[todo.importance] || tagColors["not-important"]}`}
                      >
                        {info.label}
                      </span>
                    </div>

                    {isEditing ? (
                      <input
                        className="w-full min-w-0 px-4 py-3.5 border border-border rounded-xl text-[15px] outline-none focus:border-primary focus:shadow-[0_0_0_3px_var(--color-primary-ring)]"
                        type="text"
                        value={editText}
                        autoFocus
                        onChange={(e) => setEditText(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") saveEditing(todo.id);
                          if (e.key === "Escape") cancelEditing();
                        }}
                      />
                    ) : (
                      <span
                        className={`block break-words text-[15px] ${todo.isCompleted ? "text-text-muted line-through" : ""}`}
                      >
                        {todo.text}
                      </span>
                    )}
                  </div>

                  <div className="flex shrink-0 gap-1.5">
                    {isEditing ? (
                      <>
                        <button
                          className="border-none rounded-lg px-2.5 py-2 text-[13px] cursor-pointer bg-complete-bg text-complete-text hover:opacity-80 transition-opacity"
                          type="button"
                          onClick={() => saveEditing(todo.id)}
                        >
                          저장
                        </button>
                        <button
                          className="border-none rounded-lg px-2.5 py-2 text-[13px] cursor-pointer bg-delete-bg text-delete-text hover:opacity-80 transition-opacity"
                          type="button"
                          onClick={cancelEditing}
                        >
                          취소
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          className="border-none rounded-lg px-2.5 py-2 text-[13px] cursor-pointer bg-edit-bg text-primary hover:opacity-80 transition-opacity"
                          type="button"
                          onClick={() => startEditing(todo)}
                        >
                          수정
                        </button>
                        <Link
                          href={`/todos/${todo.id}`}
                          className="border-none rounded-lg px-2.5 py-2 text-[13px] cursor-pointer bg-edit-bg text-primary hover:opacity-80 transition-opacity no-underline"
                        >
                          상세
                        </Link>
                        <button
                          className="border-none rounded-lg px-2.5 py-2 text-[13px] cursor-pointer bg-complete-bg text-complete-text hover:opacity-80 transition-opacity"
                          type="button"
                          onClick={() => toggleComplete(todo.id)}
                        >
                          {todo.isCompleted ? "취소" : "완료"}
                        </button>
                        <button
                          className="border-none rounded-lg px-2.5 py-2 text-[13px] cursor-pointer bg-delete-bg text-delete-text hover:opacity-80 transition-opacity"
                          type="button"
                          onClick={() => deleteTodo(todo.id)}
                        >
                          삭제
                        </button>
                      </>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </main>
  );
}
