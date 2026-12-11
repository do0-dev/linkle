/** 하단 내비게이션 위에 고정되는 행동 영역 (모바일), 데스크톱에서는 본문 흐름 안에 둔다 */
export function StickyCta({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="h-20 lg:hidden" aria-hidden />
      <div className="fixed inset-x-0 bottom-[calc(var(--bottom-nav-height)+env(safe-area-inset-bottom))] z-30 border-t border-gray-150 bg-white px-5 py-3 lg:static lg:border-t-0 lg:bg-transparent lg:py-5">
        <div className="mx-auto max-w-2xl">{children}</div>
      </div>
    </>
  );
}
