'use client'

import { useState, useEffect } from 'react'
import { getDateString } from '@/lib/utils'

interface MedicationLog {
  id: string
  medicationId: string
  medicationName: string
  takenAt: Date
  status: 'taken' | 'missed' | 'skipped'
}

export default function HistoryPage() {
  const [logs, setLogs] = useState<MedicationLog[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [viewMode, setViewMode] = useState<'week' | 'month'>('week')

  useEffect(() => {
    // 향후 실제 API 호출로 변경
    // 임시 샘플 데이터
    const sampleLogs: MedicationLog[] = [
      {
        id: '1',
        medicationId: '1',
        medicationName: '혈압약',
        takenAt: new Date(Date.now() - 86400000),
        status: 'taken',
      },
      {
        id: '2',
        medicationId: '2',
        medicationName: '당뇨약',
        takenAt: new Date(Date.now() - 86400000),
        status: 'missed',
      },
    ]
    setLogs(sampleLogs)
    setIsLoading(false)
  }, [])

  const groupedByDate = logs.reduce(
    (acc, log) => {
      const dateStr = getDateString(new Date(log.takenAt))
      if (!acc[dateStr]) {
        acc[dateStr] = []
      }
      acc[dateStr].push(log)
      return acc
    },
    {} as Record<string, MedicationLog[]>
  )

  if (isLoading) {
    return (
      <div className="p-4 text-center">
        <div className="inline-block w-12 h-12 border-4 border-gray-300 border-t-blue-600 rounded-full animate-spin"></div>
        <p className="text-base text-gray-600 mt-4">복약 이력을 불러오고 있어요</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="p-4 text-center">
        <div className="text-5xl mb-4">⚠️</div>
        <h1 className="text-2xl font-bold mb-2">오류가 발생했습니다</h1>
        <p className="text-base text-gray-600">{error}</p>
      </div>
    )
  }

  if (logs.length === 0) {
    return (
      <div className="p-4 flex flex-col items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="text-5xl mb-4">📅</div>
          <h1 className="text-2xl font-bold mb-2">아직 복약 기록이 없어요</h1>
          <p className="text-base text-gray-600">약물을 추가한 후 복약 버튼을 눌러주세요</p>
        </div>
      </div>
    )
  }

  return (
    <div className="p-4 mb-20">
      {/* View Mode Selector */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setViewMode('week')}
          className={`flex-1 h-12 rounded-lg font-semibold text-base transition-colors ${
            viewMode === 'week'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
          }`}
        >
          주간
        </button>
        <button
          onClick={() => setViewMode('month')}
          className={`flex-1 h-12 rounded-lg font-semibold text-base transition-colors ${
            viewMode === 'month'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
          }`}
        >
          월간
        </button>
      </div>

      {/* History List */}
      <div className="space-y-4">
        {Object.entries(groupedByDate).map(([dateStr, dateLogs]) => (
          <div key={dateStr}>
            <h2 className="text-xl font-bold mb-3 text-gray-900">{dateStr}</h2>
            <div className="space-y-2">
              {dateLogs.map((log) => (
                <div
                  key={log.id}
                  className="p-3 border border-gray-200 rounded-lg bg-white flex items-center justify-between"
                >
                  <div>
                    <p className="text-base font-semibold text-gray-900">{log.medicationName}</p>
                    <p className="text-sm text-gray-600">
                      {new Date(log.takenAt).toLocaleTimeString('ko-KR', {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </p>
                  </div>
                  <div className="text-2xl">
                    {log.status === 'taken' && '✓'}
                    {log.status === 'missed' && '⚠️'}
                    {log.status === 'skipped' && '-'}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
