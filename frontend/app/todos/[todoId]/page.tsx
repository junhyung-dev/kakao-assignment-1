"use client";

/**
 * Todo 수정 페이지 – Client Component
 *
 * useEffect로 /api/todos에서 해당 Todo를 가져오고,
 * 수정 시 fetch('/api/todos/{id}', PUT)를 통해 route.ts 프록시로 요청합니다.
 */

import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import type { Todo } from "../../types";
import { IMPORTANCE_OPTIONS } from "../../utils";

export default function EditTodoPage({
  params,
}: {
  params: Promise<{ todoId: string }>;
}) {
  const { todoId } = use(params);
  const router = useRouter();

  const [todo, setTodo] = useState<Todo | null>(null);
  const [loading, setLoading] = useState(true);
  const [text, setText] = useState("");
  const [date, setDate] = useState("");
  const [importance, setImportance] = useState("very-important");
  const [isCompleted, setIsCompleted] = useState(false);
  const [message, setMessage] = useState("");

  // API에서 Todo 데이터 로드
  useEffect(() => {
    async function loadTodo() {
      try {
        const res = await fetch("/api/todos");
        if (!res.ok) throw new Error("로드 실패");

        const todos: Todo[] = await res.json();
        const found = todos.find((t) => t.id === Number(todoId));

        if (found) {
          setTodo(found);
          setText(found.text);
          setDate(found.date);
          setImportance(found.importance);
          setIsCompleted(found.isCompleted);
        }
      } catch {
        setMessage("Todo를 불러오는데 실패했습니다.");
      } finally {
        setLoading(false);
      }
    }

    loadTodo();
  }, [todoId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) {
      setMessage("수정할 내용을 입력해주세요.");
      return;
    }

    try {
      const res = await fetch(`/api/todos/${todoId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: trimmed,
          isCompleted,
          date,
          importance,
        }),
      });

      if (!res.ok) throw new Error("수정 실패");

      router.push("/todos");
    } catch {
      setMessage("수정에 실패했습니다. 다시 시도해주세요.");
    }
  };

  if (loading) {
    return (
      <main className="min-h-screen flex justify-center items-start px-5 py-15">
        <section className="w-full max-w-[620px] bg-card p-8 rounded-[20px] shadow-[0_12px_30px_var(--color-primary-ring)]">
          <div className="animate-pulse">
            <div className="h-8 w-40 bg-primary-light rounded-lg mb-3" />
            <div className="h-4 w-64 bg-primary-light rounded mb-6" />
            <div className="flex flex-col gap-4">
              <div className="h-12 bg-primary-light rounded-xl" />
              <div className="h-12 bg-primary-light rounded-xl" />
              <div className="h-12 bg-primary-light rounded-xl" />
            </div>
          </div>
        </section>
      </main>
    );
  }

  if (!todo) {
    return (
      <main className="min-h-screen flex justify-center items-start px-5 py-15">
        <section className="w-full max-w-[620px] bg-card p-8 rounded-[20px] shadow-[0_12px_30px_var(--color-primary-ring)]">
          <h1 className="text-[32px] font-bold text-primary m-0">
            Todo를 찾을 수 없습니다
          </h1>
          <p className="mt-2 mb-6 text-text-secondary">
            해당 ID의 Todo가 존재하지 않습니다.
          </p>
          <Link
            href="/todos"
            className="inline-block py-3 px-6 rounded-xl bg-primary text-white font-bold no-underline hover:bg-primary-dark transition-colors"
          >
            목록으로 돌아가기
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen flex justify-center items-start px-5 py-15">
      <section className="w-full max-w-[620px] bg-card p-8 rounded-[20px] shadow-[0_12px_30px_var(--color-primary-ring)]">
        <h1 className="text-[32px] font-bold text-primary m-0">Todo 수정</h1>
        <p className="mt-2 mb-6 text-text-secondary">
          Todo 내용을 수정하세요.
        </p>

        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          {/* 할 일 내용 */}
          <div>
            <label
              htmlFor="edit-text"
              className="block mb-1.5 text-sm font-bold text-text"
            >
              할 일
            </label>
            <input
              id="edit-text"
              className="w-full px-4 py-3.5 border border-border rounded-xl text-[15px] outline-none focus:border-primary focus:shadow-[0_0_0_3px_var(--color-primary-ring)] transition-shadow"
              type="text"
              value={text}
              placeholder="할 일을 입력하세요"
              onChange={(e) => setText(e.target.value)}
            />
          </div>

          {/* 날짜 */}
          <div>
            <label
              htmlFor="edit-date"
              className="block mb-1.5 text-sm font-bold text-text"
            >
              날짜
            </label>
            <input
              id="edit-date"
              className="w-full px-4 py-3.5 border border-border rounded-xl text-[15px] outline-none focus:border-primary focus:shadow-[0_0_0_3px_var(--color-primary-ring)] transition-shadow"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>

          {/* 중요도 */}
          <div>
            <label
              htmlFor="edit-importance"
              className="block mb-1.5 text-sm font-bold text-text"
            >
              중요도
            </label>
            <select
              id="edit-importance"
              className="w-full px-4 py-3.5 border border-border rounded-xl bg-card text-text text-[15px] font-bold outline-none focus:border-primary focus:shadow-[0_0_0_3px_var(--color-primary-ring)] transition-shadow"
              value={importance}
              onChange={(e) => setImportance(e.target.value)}
            >
              {IMPORTANCE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {/* 완료 상태 */}
          <div className="flex items-center gap-3">
            <input
              id="edit-completed"
              type="checkbox"
              checked={isCompleted}
              onChange={(e) => setIsCompleted(e.target.checked)}
              className="w-5 h-5 accent-primary cursor-pointer"
            />
            <label
              htmlFor="edit-completed"
              className="text-sm font-bold text-text cursor-pointer"
            >
              완료됨
            </label>
          </div>

          {/* 메시지 */}
          {message && (
            <p className="text-sm text-error" role="status" aria-live="polite">
              {message}
            </p>
          )}

          {/* 버튼 */}
          <div className="flex gap-3 mt-2">
            <button
              className="flex-1 py-3.5 border-none rounded-xl bg-primary text-white text-[15px] font-bold cursor-pointer hover:bg-primary-dark transition-colors"
              type="submit"
            >
              저장하기
            </button>
            <Link
              href="/todos"
              className="flex-1 py-3.5 border-none rounded-xl bg-delete-bg text-delete-text text-[15px] font-bold cursor-pointer hover:opacity-80 transition-opacity text-center no-underline leading-normal"
            >
              취소
            </Link>
          </div>
        </form>
      </section>
    </main>
  );
}
