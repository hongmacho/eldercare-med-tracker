'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function SettingsPage() {
  const router = useRouter()
  const [voiceSpeed, setVoiceSpeed] = useState('normal')
  const [voiceVolume, setVoiceVolume] = useState(50)

  const handleLogout = () => {
    if (confirm('로그아웃하시겠어요?')) {
      router.push('/auth/login')
    }
  }

  return (
    <div className="p-4 mb-20">
      <h1 className="text-3xl font-bold mb-6">설정</h1>

      {/* 알림 설정 */}
      <section className="mb-8">
        <h2 className="text-xl font-bold mb-4 text-gray-900">알림 설정</h2>
        <div className="bg-white border border-gray-200 rounded-lg p-4 space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-base font-medium text-gray-900">복약 알림</p>
              <p className="text-sm text-gray-600">매일 정해진 시간에 알림을 받습니다</p>
            </div>
            <input type="checkbox" defaultChecked className="w-6 h-6" />
          </div>
          <hr className="border-gray-200" />
          <Link href="/elderly/notifications/settings">
            <button className="w-full text-left p-3 hover:bg-gray-50 rounded transition-colors text-base text-gray-900 font-medium">
              알림 시간 설정 →
            </button>
          </Link>
        </div>
      </section>

      {/* 음성 설정 */}
      <section className="mb-8">
        <h2 className="text-xl font-bold mb-4 text-gray-900">음성 설정</h2>
        <div className="bg-white border border-gray-200 rounded-lg p-4 space-y-4">
          {/* 음성 속도 */}
          <div>
            <label className="block text-base font-medium mb-2 text-gray-900">
              음성 속도
            </label>
            <div className="flex gap-2 text-sm text-gray-600">
              <button
                onClick={() => setVoiceSpeed('slow')}
                className={`px-3 py-1 rounded ${
                  voiceSpeed === 'slow'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 hover:bg-gray-200'
                }`}
              >
                느림
              </button>
              <button
                onClick={() => setVoiceSpeed('normal')}
                className={`px-3 py-1 rounded ${
                  voiceSpeed === 'normal'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 hover:bg-gray-200'
                }`}
              >
                보통
              </button>
              <button
                onClick={() => setVoiceSpeed('fast')}
                className={`px-3 py-1 rounded ${
                  voiceSpeed === 'fast'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 hover:bg-gray-200'
                }`}
              >
                빠름
              </button>
            </div>
          </div>

          {/* 음성 음량 */}
          <div>
            <label className="block text-base font-medium mb-2 text-gray-900">
              음성 음량: {voiceVolume}%
            </label>
            <input
              type="range"
              min="0"
              max="100"
              value={voiceVolume}
              onChange={(e) => setVoiceVolume(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
            />
          </div>
        </div>
      </section>

      {/* 보호자 설정 */}
      <section className="mb-8">
        <h2 className="text-xl font-bold mb-4 text-gray-900">보호자 관리</h2>
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <Link href="/elderly/caregiver-invite">
            <button className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white text-base font-semibold rounded-lg">
              보호자 초대하기
            </button>
          </Link>
          <div className="mt-4 p-3 bg-gray-50 rounded text-sm text-gray-600">
            <p className="font-medium mb-1 text-gray-900">등록된 보호자</p>
            <p>아직 등록된 보호자가 없습니다</p>
          </div>
        </div>
      </section>

      {/* 계정 설정 */}
      <section className="mb-8">
        <h2 className="text-xl font-bold mb-4 text-gray-900">계정</h2>
        <div className="bg-white border border-gray-200 rounded-lg p-4 space-y-2">
          <button
            onClick={handleLogout}
            className="w-full h-12 bg-gray-100 hover:bg-gray-200 text-gray-900 text-base font-semibold rounded-lg transition-colors"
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
