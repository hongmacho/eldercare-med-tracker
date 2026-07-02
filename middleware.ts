import { NextRequest, NextResponse } from 'next/server'

const publicRoutes = ['/', '/auth/login']
const apiPublicRoutes = ['/api/auth']

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname

  // 공개 경로들 (인증 없이 접근 가능)
  if (publicRoutes.some((route) => pathname === route) || pathname.startsWith('/auth/')) {
    return NextResponse.next()
  }

  // API 공개 경로
  if (apiPublicRoutes.some((route) => pathname.startsWith(route))) {
    return NextResponse.next()
  }

  // 보호된 경로: 세션 토큰 확인 (데모 수준)
  // 실제 프로덕션에서는 JWT 검증이 필요함
  const sessionToken = request.cookies.get('sessionToken')?.value
  const userId = request.cookies.get('userId')?.value

  if (!sessionToken || !userId) {
    // API 요청이면 401 반환
    if (pathname.startsWith('/api/')) {
      return NextResponse.json(
        {
          success: false,
          error: { code: 'UNAUTHORIZED', message: 'Authentication required' },
        },
        { status: 401 }
      )
    }

    // 페이지 요청이면 로그인으로 리다이렉트
    return NextResponse.redirect(new URL('/auth/login', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    '/((?!_next/static|_next/image|favicon.ico|public).*)',
  ],
}
