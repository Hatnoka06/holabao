import { Navigate, Route, Routes } from 'react-router'
import Layout from './components/Layout'
import UpdatePrompt from './components/UpdatePrompt'
import Dictionary from './pages/Dictionary'
import Lesson from './pages/Lesson'
import Path from './pages/Path'
import Profile from './pages/Profile'
import Review from './pages/Review'
import Settings from './pages/Settings'
import Skill from './pages/Skill'
import Today from './pages/Today'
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
