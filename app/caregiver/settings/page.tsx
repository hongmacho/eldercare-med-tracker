'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function CaregiverSettingsPage() {
  const router = useRouter()
  const [notificationPrefs, setNotificationPrefs] = useState({
    pushEnabled: true,
    emailEnabled: false,
    smsEnabled: true,
  })

  const handleLogout = () => {
    if (confirm('로그아웃하시겠어요?')) {
      router.push('/auth/login')
    }
  }

  return (
    <div className="p-4 mb-20 max-w-sm mx-auto">
      <h1 className="text-3xl font-bold mb-6">설정</h1>

      {/* 알림 설정 */}
      <section className="mb-8">
        <h2 className="text-xl font-bold mb-4 text-gray-900">알림 설정</h2>
        <div className="bg-white border border-gray-200 rounded-lg p-4 space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-base font-medium text-gray-900">푸시 알림</p>
              <p className="text-sm text-gray-600">실시간 알림 수신</p>
            </div>
            <input
              type="checkbox"
              checked={notificationPrefs.pushEnabled}
              onChange={(e) =>
                setNotificationPrefs({ ...notificationPrefs, pushEnabled: e.target.checked })
              }
              className="w-6 h-6"
            />
          </div>

          <hr className="border-gray-200" />

          <div className="flex justify-between items-center">
            <div>
              <p className="text-base font-medium text-gray-900">이메일 알림</p>
              <p className="text-sm text-gray-600">일일 요약 이메일</p>
            </div>
            <input
              type="checkbox"
              checked={notificationPrefs.emailEnabled}
              onChange={(e) =>
                setNotificationPrefs({ ...notificationPrefs, emailEnabled: e.target.checked })
              }
              className="w-6 h-6"
            />
          </div>

          <hr className="border-gray-200" />

          <div className="flex justify-between items-center">
            <div>
              <p className="text-base font-medium text-gray-900">SMS 알림</p>
              <p className="text-sm text-gray-600">긴급 알림만 SMS로 수신</p>
            </div>
            <input
              type="checkbox"
              checked={notificationPrefs.smsEnabled}
              onChange={(e) =>
                setNotificationPrefs({ ...notificationPrefs, smsEnabled: e.target.checked })
              }
              className="w-6 h-6"
            />
          </div>
        </div>
      </section>

      {/* 어르신 관리 */}
      <section className="mb-8">
        <h2 className="text-xl font-bold mb-4 text-gray-900">어르신 관리</h2>
        <div className="bg-white border border-gray-200 rounded-lg p-4 space-y-3">
          <div className="p-3 bg-gray-50 rounded">
            <p className="text-sm font-medium text-gray-900 mb-1">등록된 어르신</p>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• 어머니 (이은주)</li>
              <li>• 아버지 (박영준)</li>
            </ul>
          </div>

          <button className="w-full h-10 bg-blue-100 hover:bg-blue-200 text-blue-900 text-sm font-semibold rounded-lg transition-colors">
            어르신 추가하기
          </button>
        </div>
      </section>

      {/* 계정 설정 */}
      <section className="mb-8">
        <h2 className="text-xl font-bold mb-4 text-gray-900">계정</h2>
        <div className="bg-white border border-gray-200 rounded-lg p-4 space-y-2">
          <button className="w-full text-left p-3 hover:bg-gray-50 rounded transition-colors text-base text-gray-900 font-medium">
            내 정보 수정 →
          </button>

          <hr className="border-gray-200" />

          <button
            onClick={handleLogout}
            className="w-full h-10 bg-gray-100 hover:bg-gray-200 text-gray-900 text-base font-semibold rounded-lg transition-colors"
          >
            로그아웃
          </button>
        </div>
      </section>

      {/* 정보 */}
      <section>
        <div className="bg-white border border-gray-200 rounded-lg p-4 text-center text-sm text-gray-600">
          <p>어르신 약 관리 앱 v0.1.0</p>
          <p className="mt-2 text-xs">
            이 앱은 의료기기가 아니며, 의료 조언을 제공하지 않습니다.
          </p>
        </div>
      </section>
    </div>
  )
}
