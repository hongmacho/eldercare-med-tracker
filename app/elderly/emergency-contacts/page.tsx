'use client'

import { useState } from 'react'

interface Contact {
  id: string
  name: string
  phone: string
  relationship: string
  priority: number
}

interface EmergencyEvent {
  id: string
  timestamp: string
  status: 'success' | 'pending'
  contactName: string
}

export default function EmergencyContactsPage() {
  const [contacts] = useState<Contact[]>([
    { id: '1', name: '아들', phone: '010-1234-5678', relationship: '아들', priority: 0 },
    { id: '2', name: '딸', phone: '010-9876-5432', relationship: '딸', priority: 1 },
  ])

  const [emergencyLogs, setEmergencyLogs] = useState<EmergencyEvent[]>([])
  const [showConfirm, setShowConfirm] = useState(false)
  const [calling, setCalling] = useState(false)

  // 응급 호출 (맨 먼저 연락처로 전화)
  const handleEmergencyCall = async () => {
    if (contacts.length === 0) {
      alert('긴급 연락처가 없습니다.')
      return
    }

    setCalling(true)
    setShowConfirm(false)

    // 최우선 연락처로 전화
    const primaryContact = contacts[0]

    try {
      // 호출 이력 기록
      const event: EmergencyEvent = {
        id: Date.now().toString(),
        timestamp: new Date().toLocaleString('ko-KR'),
        status: 'pending',
        contactName: primaryContact.name,
      }
      setEmergencyLogs((prev) => [event, ...prev])

      // tel: 링크로 전화 시작
      window.location.href = `tel:${primaryContact.phone}`

      // 2초 후 상태 업데이트 (실제로는 API로 확인)
      setTimeout(() => {
        setEmergencyLogs((prev) =>
          prev.map((log) => (log.id === event.id ? { ...log, status: 'success' } : log))
        )
      }, 2000)
    } finally {
      setCalling(false)
    }
  }

  return (
    <div className="p-4 mb-20">
      <h1 className="text-3xl font-bold mb-6">긴급 연락처</h1>

      {/* 응급 호출 이력 */}
      {emergencyLogs.length > 0 && (
        <div className="mb-6 p-3 bg-orange-50 border border-orange-200 rounded-lg">
          <h3 className="text-base font-bold text-orange-900 mb-2">응급 호출 기록</h3>
          <div className="space-y-2 max-h-32 overflow-y-auto">
            {emergencyLogs.map((log) => (
              <div key={log.id} className="text-sm text-orange-800">
                <span className="font-semibold">{log.timestamp}</span>
                <span className="mx-2">→</span>
                <span>{log.contactName}</span>
                <span className="mx-2">
                  {log.status === 'success' ? '✓ 완료' : '⏳ 진행 중'}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 응급 호출 버튼 */}
      <div className="mb-8">
        {!showConfirm ? (
          <button
            onClick={() => setShowConfirm(true)}
            disabled={calling}
            className="w-full h-20 bg-red-600 hover:bg-red-700 disabled:bg-gray-400 text-white rounded-lg text-2xl font-bold transition-colors disabled:cursor-not-allowed"
          >
            🚨 {calling ? '연결 중...' : '도움이 필요해요'}
          </button>
        ) : (
          <div className="space-y-3">
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-base font-bold text-red-900 mb-2">
                {contacts[0]?.name}({contacts[0]?.relationship})에게 전화하시겠습니까?
              </p>
              <p className="text-sm text-red-800">{contacts[0]?.phone}</p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={handleEmergencyCall}
                className="flex-1 h-12 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg transition-colors"
              >
                네, 전화해주세요
              </button>
              <button
                onClick={() => setShowConfirm(false)}
                className="flex-1 h-12 bg-gray-300 hover:bg-gray-400 text-gray-900 font-semibold rounded-lg transition-colors"
              >
                취소
              </button>
            </div>
          </div>
        )}
        <p className="text-sm text-gray-600 text-center mt-2">
          최우선 연락처에게 긴급 도움을 요청합니다
        </p>
      </div>

      {/* 연락처 목록 */}
      <h2 className="text-lg font-bold mb-3">빠른 전화</h2>
      <div className="space-y-3 mb-20">
        {contacts.map((contact) => (
          <a
            key={contact.id}
            href={`tel:${contact.phone}`}
            className="block p-4 bg-white border border-gray-200 rounded-lg hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-base font-semibold text-gray-900">{contact.name}</p>
                <p className="text-sm text-gray-600">{contact.phone}</p>
              </div>
              <span className="text-2xl">📞</span>
            </div>
          </a>
        ))}
      </div>

      {/* 연락처 추가 버튼 */}
      <button className="fixed bottom-24 right-4 px-6 h-12 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-semibold text-base shadow-lg">
        + 연락처 추가
      </button>
    </div>
  )
}
