"use client";

/**
 * Todo 에러 화면 – Client Component
 * - error: 발생한 에러 객체
 * - reset: 에러 경계를 초기화하여 다시 시도하는 함수
 */
export default function TodosError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="min-h-screen flex justify-center items-start px-5 py-15">
      <section className="w-full max-w-[620px] bg-card p-8 rounded-[20px] shadow-[0_12px_30px_var(--color-primary-ring)] text-center">
        <div className="text-6xl mb-4">⚠️</div>
        <h1 className="text-2xl font-bold text-error m-0 mb-2">
          문제가 발생했습니다
        </h1>
        <p className="text-text-secondary mb-6">
          {error.message || "Todo 데이터를 불러오는 중 오류가 발생했습니다."}
        </p>
        <button
          className="px-6 py-3 border-none rounded-xl bg-primary text-white text-[15px] font-bold cursor-pointer hover:bg-primary-dark transition-colors"
          type="button"
          onClick={reset}
        >
          다시 시도
        </button>
      </section>
    </main>
  );
}
