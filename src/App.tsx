import { lazy } from 'react'
import { Navigate, Route, Routes } from 'react-router'
import Layout from './components/Layout'
import UpdatePrompt from './components/UpdatePrompt'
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
import { SettingsProvider } from './settings'

export default function App() {
  return (
    <SettingsProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Today />} />
          <Route path="path" element={<Path />} />
          <Route path="lesson/:unitId" element={<Lesson />} />
          <Route path="unit/:unitId/:skill" element={<Skill />} />
          <Route path="intro/:part" element={<Intro />} />
          <Route path="practice" element={<Practice />} />
          <Route path="practice/quiz" element={<Quiz />} />
          <Route path="exam/:lang/:level" element={<Exam />} />
          <Route path="review" element={<Review />} />
          <Route path="dictionary" element={<Dictionary />} />
          <Route path="profile" element={<Profile />} />
          <Route path="settings" element={<Settings />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
      <UpdatePrompt />
    </SettingsProvider>
  )
}
