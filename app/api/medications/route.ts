import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { medications } from '@/lib/db/schema'
import { eq } from 'drizzle-orm'
import { generateId } from '@/lib/utils'
import { successResponse, errorResponse } from '@/lib/api-response'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const elderlyId = searchParams.get('elderlyId')

    if (!elderlyId) {
      return NextResponse.json(
        errorResponse('MISSING_PARAM', '어르신 ID가 필요합니다'),
        { status: 400 }
      )
    }

    const meds = await db.query.medications.findMany({
      where: eq(medications.elderlyId, elderlyId),
    })

    return NextResponse.json(successResponse(meds))
  } catch (error) {
    console.error('Error fetching medications:', error)
    return NextResponse.json(
      errorResponse('INTERNAL_ERROR', '약물 조회 중 오류가 발생했습니다'),
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { elderlyId, name, dosage, frequency, timeOfDay, customTime, notes } = body

    if (!elderlyId || !name || !timeOfDay) {
      return NextResponse.json(
        errorResponse('INVALID_INPUT', '필수 필드를 입력해주세요'),
        { status: 400 }
      )
    }

    const newMedication = {
      id: generateId(),
      elderlyId,
      name,
      dosage: dosage || null,
      frequency: frequency || null,
      timeOfDay,
      customTime: customTime || null,
      notes: notes || null,
      qrCode: null,
      imageUrl: null,
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    const result = await db.insert(medications).values(newMedication).returning()

    return NextResponse.json(successResponse(result[0]), { status: 201 })
  } catch (error) {
    console.error('Error creating medication:', error)
    return NextResponse.json(
      errorResponse('INTERNAL_ERROR', '약물 생성 중 오류가 발생했습니다'),
      { status: 500 }
    )
  }
}
