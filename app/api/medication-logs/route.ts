import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { medicationLogs } from '@/lib/db/schema'
import { eq, and } from 'drizzle-orm'
import { generateId, isSameDay } from '@/lib/utils'
import { successResponse, errorResponse } from '@/lib/api-response'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const elderlyId = searchParams.get('elderlyId')
    const medicationId = searchParams.get('medicationId')
    const startDate = searchParams.get('startDate')
    const endDate = searchParams.get('endDate')

    if (!elderlyId) {
      return NextResponse.json(
        errorResponse('MISSING_PARAM', '어르신 ID가 필요합니다'),
        { status: 400 }
      )
    }

    const logs = await db.query.medicationLogs.findMany({
      where: eq(medicationLogs.elderlyId, elderlyId),
    }) as any[]

    if (medicationId) {
      return NextResponse.json(
        successResponse(logs.filter((log: any) => log.medicationId === medicationId))
      )
    }

    return NextResponse.json(successResponse(logs))
  } catch (error) {
    console.error('Error fetching medication logs:', error)
    return NextResponse.json(
      errorResponse('INTERNAL_ERROR', '복약 기록 조회 중 오류가 발생했습니다'),
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { medicationId, elderlyId, takenAt, status } = body

    if (!medicationId || !elderlyId || !takenAt || !status) {
      return NextResponse.json(
        errorResponse('INVALID_INPUT', '필수 필드를 입력해주세요'),
        { status: 400 }
      )
    }

    const now = new Date()
    const takenDate = new Date(takenAt)

    // 중복 기록 방지: 같은 약 같은 시간 2중 저장 금지
    const existingLog = await db.query.medicationLogs.findFirst({
      where: and(
        eq(medicationLogs.medicationId, medicationId),
        eq(medicationLogs.elderlyId, elderlyId)
      ),
    })

    if (existingLog && isSameDay(existingLog.takenAt, takenDate)) {
      return NextResponse.json(
        errorResponse('DUPLICATE_LOG', '이미 기록된 약입니다'),
        { status: 409 }
      )
    }

    const newLog = {
      id: generateId(),
      medicationId,
      elderlyId,
      takenAt: takenDate,
      recordedAt: now,
      status: status as 'taken' | 'missed' | 'skipped',
      voiceRecorded: false,
      notes: null,
      createdAt: now,
      updatedAt: now,
    }

    const result = await db.insert(medicationLogs).values(newLog).returning()

    return NextResponse.json(successResponse(result[0]), { status: 201 })
  } catch (error) {
    console.error('Error creating medication log:', error)
    return NextResponse.json(
      errorResponse('INTERNAL_ERROR', '복약 기록 저장 중 오류가 발생했습니다'),
      { status: 500 }
    )
  }
}
