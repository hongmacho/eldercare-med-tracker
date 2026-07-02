import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function generateId(): string {
  return crypto.randomUUID()
}

export function formatPhoneNumber(phone: string): string {
  const cleaned = phone.replace(/\D/g, '')
  if (cleaned.length === 11) {
    return `${cleaned.slice(0, 3)}-${cleaned.slice(3, 7)}-${cleaned.slice(7)}`
  }
  return phone
}

export function getCurrentDateInKorea(): Date {
  const now = new Date()
  const koreaTime = new Date(now.toLocaleString('en-US', { timeZone: 'Asia/Seoul' }))
  return koreaTime
}

export function getDateString(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function isSameDay(date1: Date, date2: Date): boolean {
  return (
    date1.getFullYear() === date2.getFullYear() &&
    date1.getMonth() === date2.getMonth() &&
    date1.getDate() === date2.getDate()
  )
}

// Web Speech API 유틸리티
export const SpeechAPI = {
  // TTS: 텍스트를 음성으로 읽어주기
  speak: (text: string, rate: number = 1, pitch: number = 1): Promise<void> => {
    return new Promise((resolve, reject) => {
      if (!('speechSynthesis' in window)) {
        reject(new Error('음성 기능을 지원하지 않는 브라우저입니다'))
        return
      }

      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = 'ko-KR'
      utterance.rate = rate
      utterance.pitch = pitch
      utterance.volume = 1

      utterance.onend = () => resolve()
      utterance.onerror = (e) => reject(e)

      window.speechSynthesis.cancel()
      window.speechSynthesis.speak(utterance)
    })
  },

  // STT: 음성을 텍스트로 인식하기
  listen: (): Promise<string> => {
    return new Promise((resolve, reject) => {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
      if (!SpeechRecognition) {
        reject(new Error('음성 인식을 지원하지 않는 브라우저입니다'))
        return
      }

      const recognition = new SpeechRecognition()
      recognition.lang = 'ko-KR'
      recognition.interimResults = true

      let transcript = ''

      recognition.onstart = () => {
        transcript = ''
      }

      recognition.onresult = (event: any) => {
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const t = event.results[i][0].transcript
          if (event.results[i].isFinal) {
            transcript += t + ' '
          } else {
            transcript = t
          }
        }
      }

      recognition.onend = () => {
        resolve(transcript.trim())
      }

      recognition.onerror = (event: any) => {
        reject(new Error(`음성 인식 오류: ${event.error}`))
      }

      recognition.start()
    })
  },

  // 브라우저 지원 확인
  isSupported: (): { tts: boolean; stt: boolean } => {
    const tts = 'speechSynthesis' in window
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
    const stt = !!SpeechRecognition
    return { tts, stt }
  },
}
