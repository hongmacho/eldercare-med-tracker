'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

interface ElderlyCare {
  id: string
  name: string
  complianceRate: number
  lastMedicationTime?: string
  missedMedications: string[]
}

export default function CaregiverDashboardPage() {
  const [elderlies, setElderlies] = useState<ElderlyCare[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    // 향후 실제 API 호출로 변경
    // 임시 샘플 데이터
    setElderlies([
      {
        id: '1',
        name: '어머니 (이은주)',
        complianceRate: 83,
        lastMedicationTime: '11:30',
        missedMedications: ['혈압약'],
      },
      {
        id: '2',
        name: '아버지 (박영준)',
        complianceRate: 100,
        lastMedicationTime: '14:45',
        missedMedications: [],
      },
    ])
    setIsLoading(false)
  }, [])

  if (isLoading) {
    return (
      <div className="p-4 flex flex-col items-center justify-center min-h-screen">
        <div className="inline-block w-12 h-12 border-4 border-gray-300 border-t-blue-600 rounded-full animate-spin"></div>
        <p className="text-base text-gray-600 mt-4">정보를 불러오고 있어요</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="p-4 flex flex-col items-center justify-center min-h-screen">
        <div className="text-5xl mb-4">⚠️</div>
        <h1 className="text-2xl font-bold mb-2">오류가 발생했습니다</h1>
        <p className="text-base text-gray-600 mb-6">{error}</p>
      </div>
    )
  }

  if (elderlies.length === 0) {
    return (
      <div className="p-4 flex flex-col items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="text-5xl mb-4">👥</div>
          <h1 className="text-2xl font-bold mb-2">등록된 어르신이 없어요</h1>
          <p className="text-base text-gray-600 mb-6">어르신을 추가해주세요</p>
          <Link href="/caregiver/elderly/add-invite">
            <button className="px-6 h-12 bg-blue-600 hover:bg-blue-700 text-white text-base font-semibold rounded-lg">
              어르신 추가하기
            </button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="p-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">어르신 건강 현황</h1>
        <Link href="/caregiver/settings">
          <button className="p-2 rounded-lg hover:bg-gray-100" aria-label="설정">
            <span className="text-2xl">⚙️</span>
          </button>
        </Link>
      </div>

      {/* Elderly Cards */}
      <div className="space-y-4 mb-20">
        {elderlies.map((elderly) => (
          <div
            key={elderly.id}
            className="p-4 border border-gray-200 rounded-lg bg-white hover:shadow-md transition-shadow"
          >
            <div className="mb-4">
              <h2 className="text-xl font-bold text-gray-900 mb-2">{elderly.name}</h2>

              {/* Compliance Chart Placeholder */}
              <div className="flex items-center gap-4 mb-3">
                <div className="w-24 h-24 rounded-full bg-gray-50 border-4 border-green-500 flex items-center justify-center">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-green-600">{elderly.complianceRate}%</p>
                    <p className="text-xs text-gray-600">복약률</p>
                  </div>
                </div>

                <div className="flex-1">
                  <p className="text-base text-gray-600 mb-1">
                    마지막 약: {elderly.lastMedicationTime || '기록 없음'}
                  </p>
                  {elderly.missedMedications.length > 0 && (
                    <div className="p-2 bg-red-50 border border-red-200 rounded">
                      <p className="text-sm text-red-900 font-medium">
                        ⚠️ {elderly.missedMedications.join(', ')} 안 먹음
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2">
              <Link href={`/caregiver/statistics?elderlyId=${elderly.id}`} className="flex-1">
                <button className="w-full h-10 bg-blue-100 hover:bg-blue-200 text-blue-900 text-sm font-semibold rounded-lg transition-colors">
                  통계 보기
                </button>
              </Link>
              <Link href={`/caregiver/elderly/${elderly.id}`} className="flex-1">
                <button className="w-full h-10 bg-gray-100 hover:bg-gray-200 text-gray-900 text-sm font-semibold rounded-lg transition-colors">
                  상세보기
                </button>
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Add Elderly Button */}
      <div className="fixed bottom-24 right-4">
        <Link href="/caregiver/elderly/add-invite">
          <button className="px-6 h-12 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-base font-semibold shadow-lg">
            + 어르신 추가
          </button>
        </Link>
      </div>
    </div>
  )
}
