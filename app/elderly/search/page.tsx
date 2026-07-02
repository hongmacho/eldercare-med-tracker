'use client'

import { useState } from 'react'
import { SpeechAPI } from '@/lib/utils'

interface Medication {
  id: string
  name: string
  dosage?: string
  frequency?: string
}

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [results, setResults] = useState<Medication[]>([])
  const [isSearching, setIsSearching] = useState(false)
  const [isListening, setIsListening] = useState(false)
  const [error, setError] = useState('')

  // 샘플 약물 데이터 (기본 약물 DB)
  const SAMPLE_MEDS: Medication[] = [
    { id: '1', name: '혈압약', dosage: '500mg', frequency: '1일 1회' },
    { id: '2', name: '당뇨약', dosage: '1mg', frequency: '1일 2회' },
    { id: '3', name: '감기약', dosage: '250mg', frequency: '1일 3회' },
    { id: '4', name: '소화제', dosage: '250mg', frequency: '필요시' },
    { id: '5', name: '종합감기약', dosage: '1정', frequency: '1일 3회' },
  ]

  const handleSearch = async (query: string) => {
    setSearchQuery(query)
    setError('')

    if (!query.trim()) {
      setResults([])
      return
    }

    setIsSearching(true)
    // 간단한 자동완성 검색 (부분 일치)
    const filtered = SAMPLE_MEDS.filter((med) => med.name.includes(query))
    setResults(filtered)
    setIsSearching(false)
  }

  const handleVoiceSearch = async () => {
    const { stt } = SpeechAPI.isSupported()

    if (!stt) {
      setError('이 브라우저에서는 음성 검색을 지원하지 않습니다. 텍스트로 검색해주세요.')
      return
    }

    try {
      setIsListening(true)
      setError('')

      // STT로 음성 인식
      const query = await SpeechAPI.listen()

      if (query) {
        setSearchQuery(query)
        await handleSearch(query)
      }
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : '음성 검색 중 오류 발생'
      setError(errorMsg)
    } finally {
      setIsListening(false)
    }
  }

  const handleTakeMedication = (medicationId: string, medicationName: string) => {
    // API 호출로 복약 기록 저장 (향후 구현)
    alert(`${medicationName}을(를) 먹었어요`)
  }

  return (
    <div className="p-4 mb-20">
      <h1 className="text-3xl font-bold mb-6">약 찾기</h1>

      {/* 에러 메시지 */}
      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-base text-red-900">{error}</p>
        </div>
      )}

      {/* Voice Search Button */}
      <button
        onClick={handleVoiceSearch}
        disabled={isListening || isSearching}
        className="w-full h-12 mb-4 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white text-base font-semibold rounded-lg flex items-center justify-center gap-2 transition-colors disabled:cursor-not-allowed"
      >
        <span className="text-xl">{isListening ? '🎤📢' : '🎤'}</span>
        {isListening ? '듣는 중...' : '약 이름 말씀해주세요'}
      </button>

      {/* Divider */}
      <div className="text-center text-gray-600 my-4 text-base">또는</div>

      {/* Text Search */}
      <input
        type="text"
        placeholder="약 이름 입력"
        value={searchQuery}
        onChange={(e) => handleSearch(e.target.value)}
        className="w-full h-12 px-4 border border-gray-300 rounded-lg mb-6 text-base"
        disabled={isSearching}
      />

      {/* Search Results */}
      {isSearching && (
        <div className="text-center">
          <div className="inline-block w-8 h-8 border-4 border-gray-300 border-t-blue-600 rounded-full animate-spin"></div>
          <p className="text-base text-gray-600 mt-2">검색 중...</p>
        </div>
      )}

      {!isSearching && results.length === 0 && searchQuery && (
        <div className="text-center text-gray-600">
          <div className="text-5xl mb-4">🔍</div>
          <p className="text-base">일치하는 약물이 없어요</p>
        </div>
      )}

      {!isSearching && results.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">검색 결과</h2>
          {results.map((med) => (
            <div
              key={med.id}
              className="p-4 border border-gray-200 rounded-lg bg-white hover:shadow-md transition-shadow cursor-pointer"
            >
              <h3 className="text-base font-semibold text-gray-900 mb-1">{med.name}</h3>
              {med.dosage && (
                <p className="text-sm text-gray-600">용량: {med.dosage}</p>
              )}
              {med.frequency && (
                <p className="text-sm text-gray-600">빈도: {med.frequency}</p>
              )}
              <button className="mt-3 w-full h-10 bg-green-600 hover:bg-green-700 text-white text-sm font-semibold rounded-lg">
                이 약을 먹었어요
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
