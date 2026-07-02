'use client'

import { useState } from 'react'

interface MedicationStat {
  name: string
  complianceRate: number
  missedDays: number
}

export default function StatisticsPage() {
  const [viewMode, setViewMode] = useState<'monthly' | 'weekly'>('monthly')
  const [selectedMonth, setSelectedMonth] = useState(new Date())

  // 샘플 데이터
  const stats: MedicationStat[] = [
    { name: '혈압약', complianceRate: 85, missedDays: 3 },
    { name: '당뇨약', complianceRate: 75, missedDays: 5 },
    { name: '소화제', complianceRate: 25, missedDays: 15 },
  ]

  const topMissed = stats.sort((a, b) => b.missedDays - a.missedDays).slice(0, 3)

  return (
    <div className="p-4 mb-20">
      <h1 className="text-3xl font-bold mb-6">어머니 복약 현황</h1>

      {/* Date Navigation */}
      <div className="flex justify-between items-center mb-6">
        <button className="text-2xl">←</button>
        <span className="text-base font-medium">
          {selectedMonth.getFullYear()}년 {selectedMonth.getMonth() + 1}월
        </span>
        <button className="text-2xl">→</button>
      </div>

      {/* View Mode Tabs */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setViewMode('monthly')}
          className={`flex-1 h-10 rounded-lg font-semibold text-sm transition-colors ${
            viewMode === 'monthly'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
          }`}
        >
          월간뷰
        </button>
        <button
          onClick={() => setViewMode('weekly')}
          className={`flex-1 h-10 rounded-lg font-semibold text-sm transition-colors ${
            viewMode === 'weekly'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
          }`}
        >
          주간뷰
        </button>
      </div>

      {/* Statistics */}
      <section className="mb-8">
        <h2 className="text-xl font-bold mb-4">약물별 복약률</h2>
        <div className="bg-white border border-gray-200 rounded-lg p-4 space-y-4">
          {stats.map((stat) => (
            <div key={stat.name}>
              <div className="flex justify-between items-center mb-2">
                <span className="text-base font-medium text-gray-900">{stat.name}</span>
                <span className="text-base font-bold text-gray-900">{stat.complianceRate}%</span>
              </div>
              <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className={`h-full ${
                    stat.complianceRate >= 80
                      ? 'bg-green-500'
                      : stat.complianceRate >= 50
                        ? 'bg-yellow-500'
                        : 'bg-red-500'
                  }`}
                  style={{ width: `${stat.complianceRate}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Top Missed Medications */}
      <section className="mb-8">
        <h2 className="text-xl font-bold mb-4">가장 많이 빠뜨린 약</h2>
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <ol className="space-y-2">
            {topMissed.map((med, idx) => (
              <li key={med.name} className="text-base text-gray-900">
                {idx + 1}. {med.name} ({med.missedDays}회)
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Trend Info */}
      <section>
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <p className="text-base text-green-900 font-medium">📈 지난달보다 ↑ 5% 증가했습니다</p>
        </div>
      </section>
    </div>
  )
}
