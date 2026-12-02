import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { useClub } from './hooks/useClub'
import { Landing } from './pages/Landing'
import { ServicePaused } from './pages/ServicePaused'

// The student app and the coach panel live in the shared Tatami app now
// (app.tatamistudio.net/kime), like every other club. This site is the club's
// public website; its old app addresses forward there so bookmarks, home
// screen icons and printed QR posters keep working.
const APP = 'https://app.tatamistudio.net/kime'

const FORWARD: [RegExp, (m: RegExpMatchArray) => string][] = [
  [/^\/app\/?(.*)$/, (m) => (m[1] ? `/${m[1]}` : '')],
  [/^\/admin\/?(.*)$/, (m) => `/admin${m[1] ? `/${m[1]}` : ''}`],
  [/^\/checkin\/(.+)$/, (m) => `/checkin/${m[1]}`],
  [/^\/(login|store|privacy|terms)\/?$/, (m) => `/${m[1]}`],
  [/^\/(register)\/?$/, () => '__register'],
  [/^\/(forgot-password|reset-password)\/?$/, (m) => `__${m[1]}`],
]

function ToApp() {
  const { pathname, search } = useLocation()
  useEffect(() => {
    let target = APP
    for (const [re, to] of FORWARD) {
      const m = pathname.match(re)
      if (m) {
        const path = to(m)
        // Account pages aren't per club in the shared app.
        target = path.startsWith('__') ? `https://app.tatamistudio.net/${path.slice(2)}` : `${APP}${path}`
        break
      }
    }
    window.location.replace(target + search)
  }, [pathname, search])
  return <div className="flex min-h-screen items-center justify-center text-muted">...</div>
}

function App() {
  const { data: club } = useClub()
  if (club && club.status !== 'live') {
    return <ServicePaused />
  }

  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="*" element={<ToApp />} />
    </Routes>
  )
}

export default App
