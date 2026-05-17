import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import './index.css'
import App from './App.tsx'
import { InfoPage } from './pages/InfoPages.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/docs-preview" element={<InfoPage pageKey="docs-preview" />} />
        <Route path="/api-plans" element={<InfoPage pageKey="api-plans" />} />
        <Route path="/changelog" element={<InfoPage pageKey="changelog" />} />
        <Route path="/privacy" element={<InfoPage pageKey="privacy" />} />
        <Route path="/terms" element={<InfoPage pageKey="terms" />} />
        <Route path="/contact" element={<InfoPage pageKey="contact" />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
