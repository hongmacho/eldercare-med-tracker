'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { SpeechAPI } from '@/lib/utils'

interface Medication {
  id: string
  name: string
  dosage?: string
  timeOfDay: string
  customTime?: string
}

interface MedicationLog {
  medicationId: string
  medicationName: string
  status: 'taken' | 'missed' | 'skipped'
  time: string
}

export default function ElderlDashboardPage() {
  const [medications, setMedications] = useState<Medication[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [voiceEnabled, setVoiceEnabled] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [todayLogs, setTodayLogs] = useState<MedicationLog[]>([])

  useEffect(() => {
    // 향후 실제 API 호출로 변경
    // 임시 샘플 데이터
    setMedications([
      { id: '1', name: '혈압약', timeOfDay: 'morning', customTime: '09:00' },
      { id: '2', name: '당뇨약', timeOfDay: 'lunch', customTime: '12:00' },
      { id: '3', name: '감기약', timeOfDay: 'dinner', customTime: '18:00' },
    ])
    setIsLoading(false)
  }, [])

  // 음성 안내: 아침 인사말 및 오늘 약물 안내
  useEffect(() => {
    const announceToday = async () => {
      if (!voiceEnabled || isSpeaking) return

      const { tts } = SpeechAPI.isSupported()
      if (!tts) {
        // TTS 미지원 시 사용자 공지
        setError('이 브라우저에서는 음성 기능을 지원하지 않습니다. 다른 브라우저를 이용해주세요.')
        return
      }

      try {
        setIsSpeaking(true)
        const medNames = medications.map((m) => m.name).join(', ')
        const text = `오늘 복용할 약은 ${medNames}입니다. 정해진 시간에 챙겨 먹어주세요.`
        await SpeechAPI.speak(text, 1, 1)
      } catch (_err) {
        setError('음성 안내 중 오류가 발생했습니다.')
      } finally {
        setIsSpeaking(false)
      }
    }

    if (voiceEnabled && medications.length > 0 && !isSpeaking) {
      announceToday()
    }
  }, [voiceEnabled, medications, isSpeaking])

  const handleTakeMedication = async (medicationId: string, medicationName: string) => {
    // 복약 기록 추가
    const newLog: MedicationLog = {
      medicationId,
      medicationName,
      status: 'taken',
      time: new Date().toLocaleTimeString('ko-KR'),
    }
    setTodayLogs((prev) => [...prev, newLog])

    // 음성 알림
    if (voiceEnabled) {
      try {
        setIsSpeaking(true)
        await SpeechAPI.speak(`${medicationName}, 감사합니다. 복약 기록을 저장했습니다.`)
      } catch (err) {
        // 오류는 무시 (이미 alert으로 알림)
      } finally {
        setIsSpeaking(false)
      }
    }
  }

  if (isLoading) {
    return (
      <div className="p-4 flex flex-col items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="mb-4">
            <div className="inline-block w-12 h-12 border-4 border-gray-300 border-t-blue-600 rounded-full animate-spin"></div>
          </div>
          <p className="text-base text-gray-600">잠깐, 약물을 불러오고 있어요</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="p-4 flex flex-col items-center justify-center min-h-screen">
        <div className="text-center max-w-sm">
          <div className="text-5xl mb-4">⚠️</div>
          <h1 className="text-2xl font-bold mb-2 text-gray-900">인터넷 연결을 확인해주세요</h1>
          <p className="text-base text-gray-600 mb-6">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white text-base font-semibold rounded-lg"
          >
            다시 시도
          </button>
        </div>
      </div>
    )
  }

  if (medications.length === 0) {
    return (
      <div className="p-4 flex flex-col items-center justify-center min-h-screen">
        <div className="text-center max-w-sm">
          <div className="text-5xl mb-4">📋</div>
          <h1 className="text-2xl font-bold mb-2 text-gray-900">아직 약물이 없어요</h1>
          <p className="text-base text-gray-600 mb-6">약물을 추가해주세요</p>
          <Link href="/elderly/medications/add">
            <button className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white text-base font-semibold rounded-lg">
              약물 추가하기
            </button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="p-4">
      {/* 알림 센터 */}
      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-base text-red-900">{error}</p>
        </div>
      )}

      {/* 오늘의 복약 체크리스트 */}
      {todayLogs.length > 0 && (
        <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg">
          <h3 className="text-base font-bold text-green-900 mb-2">오늘 복약 기록</h3>
          <div className="space-y-1">
            {todayLogs.map((log, idx) => (
              <p key={idx} className="text-sm text-green-800">
                ✓ {log.medicationName} ({log.time})
              </p>
            ))}
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">오늘의 약</h1>
        <button
          onClick={() => setVoiceEnabled(!voiceEnabled)}
          className="p-2 rounded-lg hover:bg-gray-100 disabled:opacity-50"
          aria-label="음성 안내 토글"
          disabled={isSpeaking}
        >
          <span className="text-2xl">{voiceEnabled ? '🔊' : '🔇'}</span>
        </button>
      </div>

      {/* Medication Cards */}
      <div className="space-y-4 mb-20">
        {medications.map((med) => (
          <div key={med.id} className="p-4 border border-gray-200 rounded-lg bg-white hover:shadow-md transition-shadow">
            <div className="mb-3">
              <h2 className="text-xl font-bold text-gray-900 mb-1">{med.name}</h2>
              <p className="text-base text-gray-600">
                시간: {med.customTime || med.timeOfDay}
              </p>
              {med.dosage && (
                <p className="text-base text-gray-600">용량: {med.dosage}</p>
              )}
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => handleTakeMedication(med.id, med.name)}
                className="flex-1 h-12 bg-green-600 hover:bg-green-700 text-white text-base font-semibold rounded-lg transition-colors"
              >
                약 먹음
              </button>
              <Link href={`/elderly/search?medicationId=${med.id}`}>
                <button className="h-12 px-4 bg-gray-100 hover:bg-gray-200 text-gray-900 text-base font-semibold rounded-lg transition-colors">
                  상세보기
                </button>
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Add Medication Button */}
      <div className="fixed bottom-24 right-4">
        <Link href="/elderly/medications/add">
          <button className="w-14 h-14 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-2xl shadow-lg flex items-center justify-center">
            +
          </button>
        </Link>
      </div>
    </div>
  )
}
