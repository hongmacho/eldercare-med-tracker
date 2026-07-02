'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function CaregiverInvitePage() {
  const [showQRCode, setShowQRCode] = useState(false)
  const invitationCode = 'ABC123' // 샘플 코드

  return (
    <div className="p-4 mb-20 max-w-sm mx-auto">
      <h1 className="text-3xl font-bold mb-6">보호자 초대하기</h1>

      <div className="space-y-4">
        {/* 초대 코드 */}
        <div>
          <h2 className="text-lg font-semibold mb-3 text-gray-900">초대 코드</h2>
          <div className="p-4 bg-blue-50 border-2 border-blue-300 rounded-lg text-center">
            <p className="text-sm text-gray-600 mb-2">자녀분께 이 코드를 알려주세요</p>
            <p className="text-4xl font-bold tracking-wider text-blue-900 font-mono">
              {invitationCode}
            </p>
            <button
              onClick={() => navigator.clipboard.writeText(invitationCode)}
              className="mt-3 text-sm text-blue-600 hover:text-blue-700 font-medium"
            >
              복사하기
            </button>
          </div>
        </div>

        {/* QR 코드 */}
        <div>
          <h2 className="text-lg font-semibold mb-3 text-gray-900">QR 코드</h2>
          <button
            onClick={() => setShowQRCode(!showQRCode)}
            className="w-full text-left p-4 bg-gray-50 border border-gray-200 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <p className="text-base text-gray-900 font-medium">
              {showQRCode ? '▼ QR 코드 숨기기' : '▶ QR 코드 보기'}
            </p>
          </button>

          {showQRCode && (
            <div className="mt-3 p-4 bg-white border border-gray-200 rounded-lg text-center">
              <div className="w-48 h-48 mx-auto bg-gray-100 rounded-lg flex items-center justify-center">
                <p className="text-sm text-gray-600">QR 코드 (샘플)</p>
              </div>
              <p className="text-sm text-gray-600 mt-3">
                자녀분의 앱에서 이 QR 코드를 스캔해주세요
              </p>
            </div>
          )}
        </div>

        {/* 안내 메시지 */}
        <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
          <h3 className="text-base font-semibold text-green-900 mb-2">어떻게 하나요?</h3>
          <ol className="text-sm text-green-800 space-y-1 list-decimal list-inside">
            <li>자녀분에게 위 코드를 알려주세요</li>
            <li>자녀분의 앱에서 &quot;어르신 추가하기&quot;를 탭하세요</li>
            <li>코드를 입력하면 연결됩니다</li>
          </ol>
        </div>
      </div>

      <div className="mt-6 text-center">
        <Link href="/elderly/settings">
          <button className="text-blue-600 hover:text-blue-700 font-medium">
            돌아가기
          </button>
        </Link>
      </div>
    </div>
  )
}
