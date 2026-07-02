'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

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

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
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
      console.log('약물 추가:', formData)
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
        {/* 약 이름 */}
        <div>
          <label htmlFor="name" className="block text-base font-medium mb-2">
            약 이름 <span className="text-red-600">*</span>
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="예: 혈압약"
            disabled={isLoading}
            className="w-full h-12 px-4 border border-gray-300 rounded-lg text-base disabled:bg-gray-100"
            required
          />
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

        {/* 에러 메시지 */}
        {error && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-base text-red-900">{error}</p>
          </div>
        )}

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
