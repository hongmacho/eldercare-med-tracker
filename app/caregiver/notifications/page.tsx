'use client'

import { useState } from 'react'

interface Notification {
  id: string
  time: string
  message: string
  type: 'taken' | 'missed' | 'emergency'
  read: boolean
}

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      time: '14:30',
      message: '어머니가 혈압약을 먹었습니다',
      type: 'taken',
      read: true,
    },
    {
      id: '2',
      time: '12:00',
      message: '어머니의 당뇨약 복약 누락 (1시간 경과)',
      type: 'missed',
      read: false,
    },
    {
      id: '3',
      time: '09:15',
      message: '어머니가 도움을 요청했습니다',
      type: 'emergency',
      read: false,
    },
  ])
  const [filter, setFilter] = useState<'all' | 'taken' | 'missed' | 'emergency'>('all')

  const handleMarkAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    )
  }

  const handleDelete = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id))
  }

  const filtered = notifications.filter((n) => filter === 'all' || n.type === filter)

  if (notifications.length === 0) {
    return (
      <div className="p-4 flex flex-col items-center justify-center min-h-screen">
        <div className="text-5xl mb-4">🔔</div>
        <h1 className="text-2xl font-bold mb-2">알림이 없어요</h1>
        <p className="text-base text-gray-600">모든 것이 잘되고 있습니다</p>
      </div>
    )
  }

  return (
    <div className="p-4 mb-20">
      <h1 className="text-3xl font-bold mb-6">알림 기록</h1>

      {/* Filter Buttons */}
      <div className="flex gap-2 mb-6 overflow-x-auto">
        <button
          onClick={() => setFilter('all')}
          className={`whitespace-nowrap px-4 h-10 rounded-full font-semibold text-sm transition-colors ${
            filter === 'all'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
          }`}
        >
          모두
        </button>
        <button
          onClick={() => setFilter('taken')}
          className={`whitespace-nowrap px-4 h-10 rounded-full font-semibold text-sm transition-colors ${
            filter === 'taken'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
          }`}
        >
          복약함
        </button>
        <button
          onClick={() => setFilter('missed')}
          className={`whitespace-nowrap px-4 h-10 rounded-full font-semibold text-sm transition-colors ${
            filter === 'missed'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
          }`}
        >
          미복약
        </button>
        <button
          onClick={() => setFilter('emergency')}
          className={`whitespace-nowrap px-4 h-10 rounded-full font-semibold text-sm transition-colors ${
            filter === 'emergency'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
          }`}
        >
          응급
        </button>
      </div>

      {/* Notifications List */}
      <div className="space-y-2">
        {filtered.map((notif) => (
          <div
            key={notif.id}
            className={`p-4 border rounded-lg ${
              notif.read
                ? 'bg-white border-gray-200'
                : 'bg-blue-50 border-blue-200'
            }`}
          >
            <div className="flex justify-between items-start gap-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-2xl">
                    {notif.type === 'taken' && '✓'}
                    {notif.type === 'missed' && '⚠️'}
                    {notif.type === 'emergency' && '🚨'}
                  </span>
                  <span className="text-sm text-gray-600">{notif.time}</span>
                </div>
                <p className="text-base text-gray-900 font-medium">{notif.message}</p>
              </div>
              <div className="flex gap-1">
                {!notif.read && (
                  <button
                    onClick={() => handleMarkAsRead(notif.id)}
                    className="text-xs px-2 py-1 bg-blue-100 hover:bg-blue-200 text-blue-900 rounded"
                  >
                    읽음
                  </button>
                )}
                <button
                  onClick={() => handleDelete(notif.id)}
                  className="text-xs px-2 py-1 bg-gray-100 hover:bg-gray-200 text-gray-900 rounded"
                >
                  삭제
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
