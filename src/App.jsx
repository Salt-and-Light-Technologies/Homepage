import { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Analytics } from '@vercel/analytics/react'
import Marketing from './marketing/Marketing'
import ScrollManager from './components/redesign/ScrollManager'

const TermsPage = lazy(() => import('./components/TermsPage'))
const PrivacyPage = lazy(() => import('./components/PrivacyPage'))
const BlogPage = lazy(() => import('./components/BlogPage'))
const BlogPostPage = lazy(() => import('./components/BlogPostPage'))
const AdminPage = lazy(() => import('./components/admin/AdminPage'))
const WorkPage = lazy(() => import('./pages/WorkPage'))

export default function App() {
  return <BrowserRouter>
    <ScrollManager />
    <Suspense fallback={<p role="status">Loading…</p>}>
      <Routes>
        <Route path="/work" element={<WorkPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:slug" element={<BlogPostPage />} />
        <Route path="/admin/*" element={<AdminPage />} />
        <Route path="/*" element={<Marketing />} />
      </Routes>
    </Suspense>
    <Analytics />
  </BrowserRouter>
}
