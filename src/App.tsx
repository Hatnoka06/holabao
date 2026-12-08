import { lazy, type ReactNode } from 'react'
import { Navigate, Route, Routes } from 'react-router'
import Layout from './components/Layout'
import UpdatePrompt from './components/UpdatePrompt'
import Welcome from './components/Welcome'
import Loading from './components/Loading'
import ContentGate from './components/ContentGate'
import { cloudReady, useCloud } from './lib/cloud'
import Today from './pages/Today'
// Hôm nay tải ngay; các màn khác tải khi mở để app mở nhanh hơn
const Dictionary = lazy(() => import('./pages/Dictionary'))
const Lesson = lazy(() => import('./pages/Lesson'))
const Practice = lazy(() => import('./pages/Practice'))
const Intro = lazy(() => import('./pages/Intro'))
const Quiz = lazy(() => import('./pages/Quiz'))
const Exam = lazy(() => import('./pages/Exam'))
const Path = lazy(() => import('./pages/Path'))
const Profile = lazy(() => import('./pages/Profile'))
const Review = lazy(() => import('./pages/Review'))
const Settings = lazy(() => import('./pages/Settings'))
const Skill = lazy(() => import('./pages/Skill'))
const Handbook = lazy(() => import('./pages/Handbook'))
import { SettingsProvider } from './settings'

export default function App() {
  return (
    <SettingsProvider>
      <Gate>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Today />} />
          <Route path="path" element={<Path />} />
          <Route path="lesson/:unitId" element={<ContentGate><Lesson /></ContentGate>} />
          <Route path="unit/:unitId/:skill" element={<ContentGate><Skill /></ContentGate>} />
          <Route path="intro/:part" element={<ContentGate><Intro /></ContentGate>} />
          <Route path="practice" element={<Practice />} />
          <Route path="practice/quiz" element={<ContentGate><Quiz /></ContentGate>} />
          <Route path="exam/:lang/:level" element={<ContentGate><Exam /></ContentGate>} />
          <Route path="review" element={<ContentGate><Review /></ContentGate>} />
          <Route path="grammar" element={<ContentGate><Handbook /></ContentGate>} />
          <Route path="dictionary" element={<ContentGate><Dictionary /></ContentGate>} />
          <Route path="profile" element={<Profile />} />
          <Route path="settings" element={<Settings />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
      </Gate>
      <UpdatePrompt />
    </SettingsProvider>
  )
}

/** Chưa đăng nhập (và chưa chọn học thử) thì mở màn đăng nhập trước */
function Gate({ children }: { children: ReactNode }) {
  const { email, ready, guest } = useCloud()
  if (!cloudReady || guest || email) return children
  return ready ? <Welcome /> : <Loading />
}
