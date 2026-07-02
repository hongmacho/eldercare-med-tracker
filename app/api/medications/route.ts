import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { db } from '@/lib/db'
import { medications } from '@/lib/db/schema'
import { eq } from 'drizzle-orm'
import { generateId } from '@/lib/utils'
import { successResponse, errorResponse } from '@/lib/api-response'
import { medicationSchema, type MedicationInput } from '@/lib/validation'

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

    if (!elderlyId) {
      return NextResponse.json(
        errorResponse('MISSING_PARAM', '어르신 ID가 필요합니다'),
        { status: 400 }
      )
    }

    // 데모 수준: 사용자 본인이나 권한된 보호자만 조회 가능
    // 실제 프로덕션에서는 caregiverRelations 테이블 확인 필요
    if (userId !== elderlyId) {
      return NextResponse.json(
        errorResponse('FORBIDDEN', '접근 권한이 없습니다'),
        { status: 403 }
      )
    }

    const meds = await db.query.medications.findMany({
      where: eq(medications.elderlyId, elderlyId),
    })

    return NextResponse.json(successResponse(meds))
  } catch (_error) {
    return NextResponse.json(
      errorResponse('INTERNAL_ERROR', '약물 조회 중 오류가 발생했습니다'),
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
    let validated: MedicationInput
    try {
      validated = medicationSchema.parse(body)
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

    // 권한 확인: 본인 또는 권한된 보호자만 추가 가능
    if (userId !== validated.elderlyId) {
      return NextResponse.json(
        errorResponse('FORBIDDEN', '접근 권한이 없습니다'),
        { status: 403 }
      )
    }

    const newMedication = {
      id: generateId(),
      elderlyId: validated.elderlyId,
      name: validated.name,
      dosage: validated.dosage || null,
      frequency: validated.frequency || null,
      timeOfDay: validated.timeOfDay,
      customTime: validated.customTime || null,
      notes: validated.notes || null,
      qrCode: null,
      imageUrl: null,
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    const result = await db.insert(medications).values(newMedication).returning()

    return NextResponse.json(successResponse(result[0]), { status: 201 })
  } catch (_error) {
    return NextResponse.json(
      errorResponse('INTERNAL_ERROR', '약물 생성 중 오류가 발생했습니다'),
      { status: 500 }
    )
  }
}
