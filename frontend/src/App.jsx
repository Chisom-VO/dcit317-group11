import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import Home from './pages/Home.jsx'
import Login from './pages/auth/Login.jsx'
import Signup from './pages/auth/Signup.jsx'
import Dashboard from './pages/dashboard/Dashboard.jsx'
import BrowseCourses from './pages/resources/BrowseCourses.jsx'
import CourseResources from './pages/resources/CourseResources.jsx'
import ResourceViewer from './pages/resources/ResourceViewer.jsx'
import Upload from './pages/resources/Upload.jsx'
import VerifyQueue from './pages/resources/VerifyQueue.jsx'
import Search from './pages/search/Search.jsx'
import NotFound from './pages/NotFound.jsx'

const FULL_BLEED_PATHS = new Set(['/login', '/signup', '/dashboard'])

// All pages of the app. Add new pages here.
export default function App() {
  const { pathname } = useLocation()
  const isFullBleed = FULL_BLEED_PATHS.has(pathname)

  return (
    <>
      {!isFullBleed && <Navbar />}
      <main className={isFullBleed ? 'container figma-shell-container' : 'container'}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/search" element={<Search />} />
          <Route path="/courses" element={<BrowseCourses />} />
          <Route path="/courses/:courseCode" element={<CourseResources />} />
          <Route path="/resources/:resourceId" element={<ResourceViewer />} />

          {/* Pages below need a logged-in user */}
          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/upload" element={<Upload />} />
          </Route>

          {/* Lecturer-only pages */}
          <Route element={<ProtectedRoute role="lecturer" />}>
            <Route path="/verify" element={<VerifyQueue />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  )
}