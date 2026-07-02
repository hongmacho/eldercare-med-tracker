import { NextRequest, NextResponse } from 'next/server'

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname

  // 공개 경로들 (인증 없이 접근 가능)
  if (pathname === '/' || pathname.startsWith('/auth/')) {
    return NextResponse.next()
  }

  // 향후 구현: 역할 기반 라우팅
  // const userRole = request.cookies.get('userRole')?.value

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
