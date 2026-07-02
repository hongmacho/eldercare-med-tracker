import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: '보호자 앱',
  description: '어르신의 약물 관리를 도와드립니다',
}

export default function CaregiverLayout({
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
          href="/caregiver/dashboard"
          className="flex flex-col items-center justify-center flex-1 text-base font-medium hover:bg-gray-50"
        >
          <span className="text-2xl mb-1">🏠</span>
          홈
        </a>
        <a
          href="/caregiver/statistics"
          className="flex flex-col items-center justify-center flex-1 text-base font-medium hover:bg-gray-50"
        >
          <span className="text-2xl mb-1">📊</span>
          통계
        </a>
        <a
          href="/caregiver/notifications"
          className="flex flex-col items-center justify-center flex-1 text-base font-medium hover:bg-gray-50"
        >
          <span className="text-2xl mb-1">🔔</span>
          알림
        </a>
        <a
          href="/caregiver/settings"
          className="flex flex-col items-center justify-center flex-1 text-base font-medium hover:bg-gray-50"
        >
          <span className="text-2xl mb-1">⚙️</span>
          설정
        </a>
      </nav>
    </div>
  )
}
