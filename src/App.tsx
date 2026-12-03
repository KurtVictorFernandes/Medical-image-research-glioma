import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { AppShell } from './components/layout/AppShell'
import { DashboardPage } from './pages/DashboardPage'
import { NotFoundPage } from './pages/NotFoundPage'
import {
  AdminPage,
  CasesPage,
  ComparisonPage,
  NewAnalysisPage,
  ResultsPage,
  SettingsPage,
} from './pages/PlaceholderPages'

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppShell />}>
          <Route index element={<DashboardPage />} />
          <Route path="analyses/new" element={<NewAnalysisPage />} />
          <Route path="cases" element={<CasesPage />} />
          <Route path="results" element={<ResultsPage />} />
          <Route path="comparison" element={<ComparisonPage />} />
          <Route path="settings" element={<SettingsPage />} />
          <Route path="admin" element={<AdminPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
