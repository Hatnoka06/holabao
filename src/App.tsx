import { Navigate, Route, Routes } from 'react-router'
import Layout from './components/Layout'
import Path from './pages/Path'
import { Dictionary, Profile, Review } from './pages/Placeholders'
import Settings from './pages/Settings'
import Today from './pages/Today'
import { SettingsProvider } from './settings'

export default function App() {
  return (
    <SettingsProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Today />} />
          <Route path="path" element={<Path />} />
          <Route path="review" element={<Review />} />
          <Route path="dictionary" element={<Dictionary />} />
          <Route path="profile" element={<Profile />} />
          <Route path="settings" element={<Settings />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </SettingsProvider>
  )
}
