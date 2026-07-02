import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: '어르신 약 관리',
  description: '약을 먹고 안심하세요',
}

export default function ElderlyLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-white pb-20">
      {children}

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex justify-around h-20">
        <a
          href="/elderly/dashboard"
          className="flex flex-col items-center justify-center flex-1 text-base font-medium hover:bg-gray-50"
        >
          <span className="text-2xl mb-1">📋</span>
          기록
        </a>
        <a
          href="/elderly/search"
          className="flex flex-col items-center justify-center flex-1 text-base font-medium hover:bg-gray-50"
        >
          <span className="text-2xl mb-1">🔍</span>
          약 찾기
        </a>
        <a
          href="/elderly/settings"
          className="flex flex-col items-center justify-center flex-1 text-base font-medium hover:bg-gray-50"
        >
          <span className="text-2xl mb-1">⚙️</span>
          설정
        </a>
      </nav>
    </div>
  )
}
