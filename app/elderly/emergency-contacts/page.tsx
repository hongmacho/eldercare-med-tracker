'use client'

import { useState } from 'react'

interface Contact {
  id: string
  name: string
  phone: string
  relationship: string
  priority: number
}

export default function EmergencyContactsPage() {
  const [contacts] = useState<Contact[]>([
    { id: '1', name: '아들', phone: '010-1234-5678', relationship: '아들', priority: 0 },
    { id: '2', name: '딸', phone: '010-9876-5432', relationship: '딸', priority: 1 },
  ])

  return (
    <div className="p-4 mb-20">
      <h1 className="text-3xl font-bold mb-6">긴급 연락처</h1>

      {/* 긴급 호출 버튼 */}
      <div className="mb-8">
        <button className="w-full h-20 bg-red-600 hover:bg-red-700 text-white rounded-lg text-2xl font-bold transition-colors">
          🚨 도움이 필요해요
        </button>
        <p className="text-sm text-gray-600 text-center mt-2">
          자녀에게 긴급 도움을 요청합니다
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
