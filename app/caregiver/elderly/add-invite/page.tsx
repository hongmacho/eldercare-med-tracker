'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function AddInvitePage() {
  const [invitationCode, setInvitationCode] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [showQR, setShowQR] = useState(false)

  const handleInviteCode = async () => {
    setError('')
    setSuccess('')

    if (!invitationCode.trim()) {
      setError('초대 코드를 입력해주세요')
      return
    }

    setIsLoading(true)

    try {
      // 향후 실제 API 호출로 변경
      console.log('초대 코드로 어르신 추가:', invitationCode)
      setSuccess('어르신이 추가되었습니다!')
      setInvitationCode('')
    } catch {
      setError('어르신을 추가하지 못했습니다')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="p-4 mb-20 max-w-sm mx-auto">
      <h1 className="text-3xl font-bold mb-6">어르신 추가하기</h1>

      {/* Method Tabs */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setShowQR(false)}
          className={`flex-1 h-10 rounded-lg font-semibold text-sm transition-colors ${
            !showQR
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
          }`}
        >
          코드 입력
        </button>
        <button
          onClick={() => setShowQR(true)}
          className={`flex-1 h-10 rounded-lg font-semibold text-sm transition-colors ${
            showQR
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
          }`}
        >
          QR 스캔
        </button>
      </div>

      {/* Code Input */}
      {!showQR && (
        <div className="space-y-4">
          <p className="text-base text-gray-600 mb-4">
            어르신으로부터 6자리 초대 코드를 받아주세요
          </p>

          <input
            type="text"
            value={invitationCode}
            onChange={(e) => setInvitationCode(e.target.value.toUpperCase())}
            placeholder="예: ABC123"
            maxLength={6}
            disabled={isLoading}
            className="w-full h-12 px-4 border border-gray-300 rounded-lg text-base font-mono text-center text-xl disabled:bg-gray-100"
          />

          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-base text-red-900">{error}</p>
            </div>
          )}

          {success && (
            <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-base text-green-900">{success}</p>
            </div>
          )}

          <button
            onClick={handleInviteCode}
            disabled={isLoading || !invitationCode.trim()}
            className="w-full h-12 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white text-base font-semibold rounded-lg transition-colors disabled:cursor-not-allowed"
          >
            {isLoading ? '확인 중...' : '확인'}
          </button>
        </div>
      )}

      {/* QR Scan */}
      {showQR && (
        <div className="space-y-4">
          <div className="bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
            <p className="text-5xl mb-4">📱</p>
            <p className="text-base text-gray-600">
              QR 스캔 기능은 향후 구현됩니다
            </p>
          </div>
        </div>
      )}

      {/* Help Section */}
      <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <h3 className="text-base font-semibold text-blue-900 mb-2">도움말</h3>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• 어르신의 설정 페이지에서 초대 코드를 찾을 수 있습니다</li>
          <li>• 초대 코드는 한 번만 사용할 수 있습니다</li>
          <li>• 문제가 발생하면 고객 지원팀에 연락해주세요</li>
        </ul>
      </div>

      <div className="mt-6 text-center">
        <Link href="/caregiver/dashboard">
          <button className="text-blue-600 hover:text-blue-700 font-medium">
            돌아가기
          </button>
        </Link>
      </div>
    </div>
  )
}
