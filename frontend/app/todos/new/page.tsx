"use client";

/**
 * Todo 생성 페이지 – Client Component
 *
 * 폼 submit 시 fetch('/api/todos', POST)를 통해 route.ts 프록시로 요청합니다.
 * route.ts → FastAPI POST /todos → DB에 저장
 */

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { IMPORTANCE_OPTIONS } from "../../utils";

export default function NewTodoPage() {
  const router = useRouter();
  const [text, setText] = useState("");
  const [date, setDate] = useState(() => {
    const today = new Date();
    return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  });
  const [importance, setImportance] = useState("very-important");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) {
      setMessage("할 일을 입력해주세요.");
      return;
    }

    try {
      const res = await fetch("/api/todos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: trimmed, date, importance }),
      });

      if (!res.ok) throw new Error("생성 실패");

      router.push("/todos");
    } catch {
      setMessage("Todo 생성에 실패했습니다. 다시 시도해주세요.");
    }
  };

  return (
    <main className="min-h-screen flex justify-center items-start px-5 py-15">
      <section className="w-full max-w-[620px] bg-card p-8 rounded-[20px] shadow-[0_12px_30px_var(--color-primary-ring)]">
        <h1 className="text-[32px] font-bold text-primary m-0">
          새 Todo 만들기
        </h1>
        <p className="mt-2 mb-6 text-text-secondary">
          새로운 할 일을 추가하세요.
        </p>

        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          {/* 할 일 내용 */}
          <div>
            <label
              htmlFor="todo-text"
              className="block mb-1.5 text-sm font-bold text-text"
            >
              할 일
            </label>
            <input
              id="todo-text"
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
              htmlFor="todo-date"
              className="block mb-1.5 text-sm font-bold text-text"
            >
              날짜
            </label>
            <input
              id="todo-date"
              className="w-full px-4 py-3.5 border border-border rounded-xl text-[15px] outline-none focus:border-primary focus:shadow-[0_0_0_3px_var(--color-primary-ring)] transition-shadow"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>

          {/* 중요도 */}
          <div>
            <label
              htmlFor="todo-importance"
              className="block mb-1.5 text-sm font-bold text-text"
            >
              중요도
            </label>
            <select
              id="todo-importance"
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
              추가하기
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
