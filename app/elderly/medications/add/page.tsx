'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

// 기본 약물 DB (시드 데이터)
const MEDICATION_DB = [
  { name: '혈압약', dosage: '500mg', frequency: '1일 1회' },
  { name: '당뇨약', dosage: '1mg', frequency: '1일 2회' },
  { name: '감기약', dosage: '250mg', frequency: '1일 3회' },
  { name: '소화제', dosage: '250mg', frequency: '필요시' },
  { name: '종합감기약', dosage: '1정', frequency: '1일 3회' },
  { name: '아스피린', dosage: '100mg', frequency: '1일 1회' },
  { name: '종합비타민', dosage: '1정', frequency: '1일 1회' },
  { name: '소염진통제', dosage: '500mg', frequency: '필요시' },
]

export default function AddMedicationPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    name: '',
    dosage: '',
    frequency: '',
    timeOfDay: 'morning' as 'morning' | 'lunch' | 'dinner' | 'custom',
    customTime: '',
  })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [suggestions, setSuggestions] = useState<typeof MEDICATION_DB>([])
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const [imageStatus, setImageStatus] = useState('')

  const handleNameChange = (value: string) => {
    setFormData((prev) => ({
      ...prev,
      name: value,
    }))

    // 약물명 자동완성 검색
    if (value.trim()) {
      const filtered = MEDICATION_DB.filter((med) => med.name.includes(value))
      setSuggestions(filtered)
      setShowSuggestions(true)
    } else {
      setSuggestions([])
      setShowSuggestions(false)
    }
  }

  // 자동완성 선택
  const handleSelectSuggestion = (med: (typeof MEDICATION_DB)[0]) => {
    setFormData((prev) => ({
      ...prev,
      name: med.name,
      dosage: med.dosage,
      frequency: med.frequency,
    }))
    setShowSuggestions(false)
    setSuggestions([])
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target

    if (name === 'name') {
      handleNameChange(value)
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }))
    }
  }

  // 사진 업로드 처리
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    // 파일 크기 확인 (5MB 이하)
    if (file.size > 5 * 1024 * 1024) {
      setError('사진 크기는 5MB 이하여야 합니다')
      return
    }

    // FileReader로 이미지 읽기
    const reader = new FileReader()
    reader.onload = (e) => {
      setUploadedImage(e.target?.result as string)
      setImageStatus('수동 확인 필요')
      setError('')
    }
    reader.onerror = () => {
      setError('사진 업로드 중 오류가 발생했습니다')
    }
    reader.readAsDataURL(file)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!formData.name) {
      setError('약 이름을 입력해주세요')
      return
    }

    setIsLoading(true)

    try {
      // 향후 실제 API 호출로 변경
      alert('약물이 추가되었습니다')
      router.push('/elderly/dashboard')
    } catch {
      setError('약물 추가 중 오류가 발생했습니다')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="p-4 mb-20 max-w-sm mx-auto">
      <h1 className="text-3xl font-bold mb-6">약물 추가하기</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* 에러 메시지 */}
        {error && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-base text-red-900">{error}</p>
          </div>
        )}

        {/* 약 이름 (자동완성) */}
        <div>
          <label htmlFor="name" className="block text-base font-medium mb-2">
            약 이름 <span className="text-red-600">*</span>
          </label>
          <div className="relative">
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              onFocus={() => formData.name.trim() && setShowSuggestions(true)}
              onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
              placeholder="예: 혈압약"
              disabled={isLoading}
              className="w-full h-12 px-4 border border-gray-300 rounded-lg text-base disabled:bg-gray-100"
              required
            />

            {/* 자동완성 드롭다운 */}
            {showSuggestions && suggestions.length > 0 && (
              <div className="absolute top-12 left-0 right-0 bg-white border border-gray-300 rounded-lg shadow-lg z-10 max-h-48 overflow-y-auto">
                {suggestions.map((med, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleSelectSuggestion(med)}
                    className="w-full text-left px-4 py-2 hover:bg-blue-50 border-b border-gray-200 last:border-b-0 text-base"
                  >
                    <p className="font-semibold text-gray-900">{med.name}</p>
                    <p className="text-sm text-gray-600">
                      {med.dosage} • {med.frequency}
                    </p>
                  </button>
                ))}
              </div>
            )}
          </div>
          {suggestions.length > 0 && showSuggestions && (
            <p className="text-sm text-gray-600 mt-1">
              💡 {suggestions.length}개의 약물을 찾았습니다. 선택하거나 직접 입력하세요.
            </p>
          )}
        </div>

        {/* 용량 */}
        <div>
          <label htmlFor="dosage" className="block text-base font-medium mb-2">
            용량 (선택사항)
          </label>
          <input
            type="text"
            id="dosage"
            name="dosage"
            value={formData.dosage}
            onChange={handleChange}
            placeholder="예: 500mg"
            disabled={isLoading}
            className="w-full h-12 px-4 border border-gray-300 rounded-lg text-base disabled:bg-gray-100"
          />
        </div>

        {/* 복용 빈도 */}
        <div>
          <label htmlFor="frequency" className="block text-base font-medium mb-2">
            복용 빈도 (선택사항)
          </label>
          <input
            type="text"
            id="frequency"
            name="frequency"
            value={formData.frequency}
            onChange={handleChange}
            placeholder="예: 1일 3회"
            disabled={isLoading}
            className="w-full h-12 px-4 border border-gray-300 rounded-lg text-base disabled:bg-gray-100"
          />
        </div>

        {/* 복용 시간 */}
        <div>
          <label htmlFor="timeOfDay" className="block text-base font-medium mb-2">
            복용 시간 <span className="text-red-600">*</span>
          </label>
          <select
            id="timeOfDay"
            name="timeOfDay"
            value={formData.timeOfDay}
            onChange={handleChange}
            disabled={isLoading}
            className="w-full h-12 px-4 border border-gray-300 rounded-lg text-base disabled:bg-gray-100"
          >
            <option value="morning">아침</option>
            <option value="lunch">점심</option>
            <option value="dinner">저녁</option>
            <option value="custom">기타</option>
          </select>
        </div>

        {/* 커스텀 시간 */}
        {formData.timeOfDay === 'custom' && (
          <div>
            <label htmlFor="customTime" className="block text-base font-medium mb-2">
              시간 (HH:MM 형식)
            </label>
            <input
              type="time"
              id="customTime"
              name="customTime"
              value={formData.customTime}
              onChange={handleChange}
              disabled={isLoading}
              className="w-full h-12 px-4 border border-gray-300 rounded-lg text-base disabled:bg-gray-100"
            />
          </div>
        )}

        {/* 사진 업로드 (M2) */}
        <div>
          <label className="block text-base font-medium mb-2">
            약물 사진 (선택사항)
          </label>
          <div className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-400 transition-colors">
            {uploadedImage ? (
              <div className="text-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={uploadedImage}
                  alt="uploaded"
                  className="w-24 h-24 mx-auto mb-2 rounded-lg object-cover"
                />
                <p className="text-sm font-semibold text-gray-900 mb-1">
                  사진이 업로드되었습니다
                </p>
                <p className="text-xs text-orange-600 font-semibold mb-3">
                  ⚠️ {imageStatus}
                </p>
                <label className="text-sm text-blue-600 hover:text-blue-700 cursor-pointer">
                  다시 선택
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                    disabled={isLoading}
                  />
                </label>
              </div>
            ) : (
              <label className="block text-center cursor-pointer">
                <p className="text-2xl mb-2">📷</p>
                <p className="text-base font-semibold text-gray-900 mb-1">
                  약물 사진을 선택하세요
                </p>
                <p className="text-sm text-gray-600 mb-3">
                  또는 드래그하여 놓으세요
                </p>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                  disabled={isLoading}
                />
                <span className="text-sm text-blue-600 hover:text-blue-700">
                  파일 선택
                </span>
              </label>
            )}
          </div>
          <p className="text-xs text-gray-600 mt-2">
            💡 사진을 업로드하면 수동 확인 후 약물 정보를 보강합니다
          </p>
        </div>

        {/* 버튼 */}
        <div className="flex gap-3 pt-4">
          <button
            type="button"
            onClick={() => router.back()}
            disabled={isLoading}
            className="flex-1 h-12 bg-gray-100 hover:bg-gray-200 text-gray-900 text-base font-semibold rounded-lg disabled:opacity-50"
          >
            취소
          </button>
          <button
            type="submit"
            disabled={isLoading}
            className="flex-1 h-12 bg-blue-600 hover:bg-blue-700 text-white text-base font-semibold rounded-lg disabled:opacity-50"
          >
            {isLoading ? '저장 중...' : '저장하기'}
          </button>
        </div>
      </form>
    </div>
  )
}
