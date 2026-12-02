import { Route, Routes } from 'react-router-dom'
import Contact from './Contact'
import { SiteLayout } from './layout'
import { About, Detail, Home, Industries, NotFound, Services, Solutions } from './pages'
import './site.css'

export default function Marketing() {
  return <SiteLayout>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/services" element={<Services />} />
      <Route path="/services/:slug" element={<Detail type="services" />} />
      <Route path="/solutions" element={<Solutions />} />
      <Route path="/solutions/:slug" element={<Detail type="solutions" />} />
      <Route path="/industries" element={<Industries />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  </SiteLayout>
}
