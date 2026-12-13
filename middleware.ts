import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => request.cookies.set(name, value))
          supabaseResponse = NextResponse.next({
            request,
          })
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  // On récupère l'utilisateur
  const { data: { user } } = await supabase.auth.getUser()

  // 1. PROTECTION DE LA PAGE DASHBOARD (Espace Membre)
  if (!user && request.nextUrl.pathname.startsWith('/dashboard')) {
    const url = request.nextUrl.clone()
    url.pathname = '/espace-membre'
    return NextResponse.redirect(url)
  }

  // 2. PROTECTION DE LA PAGE VIP (Pronostics VIP)
  if (request.nextUrl.pathname.startsWith('/pronostics-vip')) {
    // Si le visiteur n'est pas connecté, on le redirige vers la page des tarifs
    if (!user) {
      const url = request.nextUrl.clone()
      url.pathname = '/vip'
      return NextResponse.redirect(url)
    }

    // On récupère son plan (gratuit, vip ou vip_premium)
    const userPlan = user.user_metadata?.plan || 'gratuit'

    // Si c'est un membre gratuit, on le redirige aussi vers la page des tarifs
    // (Sauf si c'est toi l'admin, pour que tu puisses tester)
    if (userPlan === 'gratuit' && user.email !== 'lexisparker39@gmail.com') {
      const url = request.nextUrl.clone()
      url.pathname = '/vip'
      return NextResponse.redirect(url)
    }
  }

  return supabaseResponse
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}