'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function Home() {
  const router = useRouter()

  useEffect(() => {
    // 로그인 페이지로 리다이렉트
    router.push('/auth/login')
  }, [router])

  return (
    <div className="flex items-center justify-center min-h-screen bg-white">
      <p className="text-base text-gray-600">로딩 중...</p>
    </div>
  )
}
