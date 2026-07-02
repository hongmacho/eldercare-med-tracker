'use client'

import { useState } from 'react'

export default function NotificationSettingsPage() {
  const [times, setTimes] = useState(['09:00', '12:00', '18:00'])
  const [newTime, setNewTime] = useState('')

  const handleAddTime = () => {
    if (newTime && !times.includes(newTime)) {
      setTimes([...times, newTime].sort())
      setNewTime('')
    }
  }

  const handleRemoveTime = (time: string) => {
    setTimes(times.filter((t) => t !== time))
  }

  return (
    <div className="p-4 mb-20 max-w-sm mx-auto">
      <h1 className="text-3xl font-bold mb-6">알림 시간 설정</h1>

      <div className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold mb-3 text-gray-900">등록된 시간</h2>
          <div className="space-y-2">
            {times.length === 0 ? (
              <p className="text-base text-gray-600">등록된 시간이 없습니다</p>
            ) : (
              times.map((time) => (
                <div
                  key={time}
                  className="flex justify-between items-center p-3 bg-gray-50 border border-gray-200 rounded-lg"
                >
                  <span className="text-base font-medium text-gray-900">{time}</span>
                  <button
                    onClick={() => handleRemoveTime(time)}
                    className="text-red-600 hover:text-red-700 font-semibold"
                  >
                    삭제
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        <hr className="border-gray-200" />

        <div>
          <h2 className="text-lg font-semibold mb-3 text-gray-900">시간 추가</h2>
          <div className="flex gap-2">
            <input
              type="time"
              value={newTime}
              onChange={(e) => setNewTime(e.target.value)}
              className="flex-1 h-10 px-3 border border-gray-300 rounded-lg text-base"
            />
            <button
              onClick={handleAddTime}
              disabled={!newTime}
              className="h-10 px-4 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold rounded-lg"
            >
              추가
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
