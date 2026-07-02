'use client'

import { useState } from 'react'

export default function LoginPage() {
  const [phoneNumber, setPhoneNumber] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    try {
      // 향후 실제 인증 로직으로 변경
      console.log('로그인 시도:', phoneNumber)
    } catch {
      setError('로그인 중 오류가 발생했습니다.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-4">
      <div className="w-full max-w-sm">
        <h1 className="text-3xl font-bold text-center mb-2">어르신 약 관리</h1>
        <p className="text-base text-center text-gray-600 mb-8">약을 먹고 안심하세요</p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="phone" className="block text-base font-medium mb-2">
              핸드폰 번호
            </label>
            <input
              id="phone"
              type="tel"
              placeholder="010-1234-5678"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              disabled={isLoading}
              className="w-full px-4 py-3 text-base border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
              aria-label="핸드폰 번호"
            />
          </div>

          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-base text-red-900">{error}</p>
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading || !phoneNumber}
            className="w-full h-12 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white text-lg font-semibold rounded-lg transition-colors disabled:cursor-not-allowed"
          >
            {isLoading ? '진행 중...' : '인증 번호 받기'}
          </button>

          <p className="text-base text-center text-gray-600">
            인증 번호를 문자로 받으실 거예요
          </p>
        </form>
      </div>
    </div>
  )
}
