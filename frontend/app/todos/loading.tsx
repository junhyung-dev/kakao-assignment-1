/**
 * Todo 로딩 화면 – Server Component
 *
 * [개념] Next.js는 page.tsx가 로드되는 동안 같은 폴더의 loading.tsx를 자동 표시합니다.
 * 이것은 React의 Suspense 경계와 동일한 역할을 합니다.
 * 정적 UI만 표시하므로 Server Component(기본)로 충분합니다.
 */
export default function TodosLoading() {
  return (
    <main className="min-h-screen flex justify-center items-start px-5 py-15">
      <section className="w-full max-w-[620px] bg-card p-8 rounded-[20px] shadow-[0_12px_30px_var(--color-primary-ring)]">
        <div className="animate-pulse">
          {/* 제목 스켈레톤 */}
          <div className="h-8 w-40 bg-primary-light rounded-lg mb-3" />
          <div className="h-4 w-64 bg-primary-light rounded mb-6" />

          {/* 주간 네비게이터 스켈레톤 */}
          <div className="p-3 rounded-2xl bg-primary-light mb-5">
            <div className="flex justify-between mb-3">
              <div className="h-9 w-20 bg-card rounded-lg" />
              <div className="h-9 w-48 bg-card rounded-lg" />
              <div className="h-9 w-20 bg-card rounded-lg" />
            </div>
            <div className="grid grid-cols-7 gap-2">
              {Array.from({ length: 7 }).map((_, i) => (
                <div key={i} className="h-[86px] bg-card rounded-xl" />
              ))}
            </div>
          </div>

          {/* 폼 스켈레톤 */}
          <div className="flex gap-2.5 mb-4">
            <div className="flex-1 h-12 bg-primary-light rounded-xl" />
            <div className="w-[130px] h-12 bg-primary-light rounded-xl" />
            <div className="w-16 h-12 bg-primary-light rounded-xl" />
          </div>

          {/* 필터 탭 스켈레톤 */}
          <div className="flex gap-2 p-1.5 rounded-[14px] bg-primary-light mb-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="flex-1 h-10 bg-card rounded-lg" />
            ))}
          </div>

          {/* Todo 아이템 스켈레톤 */}
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="flex items-center gap-3 p-3.5 mt-2.5 border border-border-light rounded-[14px] bg-item-bg"
            >
              <div className="flex-1">
                <div className="h-5 w-16 bg-primary-light rounded-full mb-2" />
                <div className="h-4 w-full bg-primary-light rounded" />
              </div>
              <div className="flex gap-1.5">
                {Array.from({ length: 3 }).map((_, j) => (
                  <div key={j} className="h-8 w-12 bg-primary-light rounded-lg" />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
