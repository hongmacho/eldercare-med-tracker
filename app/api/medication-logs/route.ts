import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { db } from '@/lib/db'
import { medicationLogs } from '@/lib/db/schema'
import { eq, and, between } from 'drizzle-orm'
import { generateId } from '@/lib/utils'
import { successResponse, errorResponse } from '@/lib/api-response'
import { medicationLogSchema, type MedicationLogInput } from '@/lib/validation'

function getAuthenticatedUserId(request: NextRequest): string | null {
  const userId = request.cookies.get('userId')?.value
  return userId || null
}

export async function GET(request: NextRequest) {
  try {
    // 권한 검사
    const userId = getAuthenticatedUserId(request)
    if (!userId) {
      return NextResponse.json(
        errorResponse('UNAUTHORIZED', '인증이 필요합니다'),
        { status: 401 }
      )
    }

    const { searchParams } = new URL(request.url)
    const elderlyId = searchParams.get('elderlyId')
    const medicationId = searchParams.get('medicationId')

    if (!elderlyId) {
      return NextResponse.json(
        errorResponse('MISSING_PARAM', '어르신 ID가 필요합니다'),
        { status: 400 }
      )
    }

    // 데모 수준: 사용자 본인이나 권한된 보호자만 조회 가능
    if (userId !== elderlyId) {
      return NextResponse.json(
        errorResponse('FORBIDDEN', '접근 권한이 없습니다'),
        { status: 403 }
      )
    }

    const logs = await db.query.medicationLogs.findMany({
      where: eq(medicationLogs.elderlyId, elderlyId),
    })

    if (medicationId) {
      const filtered = logs.filter((log) => log.medicationId === medicationId)
      return NextResponse.json(successResponse(filtered))
    }

    return NextResponse.json(successResponse(logs))
  } catch (_error) {
    return NextResponse.json(
      errorResponse('INTERNAL_ERROR', '복약 기록 조회 중 오류가 발생했습니다'),
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    // 권한 검사
    const userId = getAuthenticatedUserId(request)
    if (!userId) {
      return NextResponse.json(
        errorResponse('UNAUTHORIZED', '인증이 필요합니다'),
        { status: 401 }
      )
    }

    let body: unknown
    try {
      body = await request.json()
    } catch (_parseError) {
      return NextResponse.json(
        errorResponse('INVALID_JSON', '요청 형식이 잘못되었습니다. JSON을 확인해주세요.'),
        { status: 400 }
      )
    }

    // Zod 검증
    let validated: MedicationLogInput
    try {
      validated = medicationLogSchema.parse(body)
    } catch (validationError) {
      if (validationError instanceof z.ZodError) {
        const firstError = validationError.issues[0]
        return NextResponse.json(
          errorResponse('VALIDATION_ERROR', firstError.message),
          { status: 400 }
        )
      }
      throw validationError
    }

    // 권한 확인: 본인 또는 권한된 보호자만 기록 추가 가능
    if (userId !== validated.elderlyId) {
      return NextResponse.json(
        errorResponse('FORBIDDEN', '접근 권한이 없습니다'),
        { status: 403 }
      )
    }

    const now = new Date()
    const takenDate = new Date(validated.takenAt)

    // 시작과 끝 시간 계산 (같은 날 24시간 범위)
    const startOfDay = new Date(takenDate)
    startOfDay.setHours(0, 0, 0, 0)

    const endOfDay = new Date(takenDate)
    endOfDay.setHours(23, 59, 59, 999)

    // 트랜잭션 사용: 중복 체크와 삽입을 원자적으로 처리
    try {
      const result = await db.transaction(async (tx) => {
        // 같은 약, 같은 사람, 같은 날짜에 중복 기록이 있는지 확인
        const existing = await tx.query.medicationLogs.findFirst({
          where: and(
            eq(medicationLogs.medicationId, validated.medicationId),
            eq(medicationLogs.elderlyId, validated.elderlyId),
            between(medicationLogs.takenAt, startOfDay, endOfDay)
          ),
        })

        if (existing) {
          throw new Error('DUPLICATE_LOG')
        }

        const newLog = {
          id: generateId(),
          medicationId: validated.medicationId,
          elderlyId: validated.elderlyId,
          takenAt: takenDate,
          recordedAt: now,
          status: validated.status as 'taken' | 'missed' | 'skipped',
          voiceRecorded: validated.voiceRecorded ?? false,
          notes: validated.notes || null,
          createdAt: now,
          updatedAt: now,
        }

        return await tx.insert(medicationLogs).values(newLog).returning()
      })

      return NextResponse.json(successResponse(result[0]), { status: 201 })
    } catch (transactionError) {
      if (transactionError instanceof Error && transactionError.message === 'DUPLICATE_LOG') {
        return NextResponse.json(
          errorResponse('DUPLICATE_LOG', '이미 기록된 약입니다'),
          { status: 409 }
        )
      }
      throw transactionError
    }
  } catch (_error) {
    return NextResponse.json(
      errorResponse('INTERNAL_ERROR', '복약 기록 저장 중 오류가 발생했습니다'),
      { status: 500 }
    )
  }
}
