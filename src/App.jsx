import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Profile from './pages/Profile.jsx'
import QuizCentre from './pages/QuizCentre.jsx'
import QuizAttempt from './pages/QuizAttempt.jsx'
import QuizResult from './pages/QuizResult.jsx'
import Resources from './pages/Resources.jsx'
import ResourceDomain from './pages/ResourceDomain.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Profile />} />
        <Route path="quizzes" element={<QuizCentre />} />
        <Route path="quizzes/:quizId" element={<QuizAttempt />} />
        <Route path="quizzes/:quizId/result" element={<QuizResult />} />
        <Route path="resources" element={<Resources />} />
        <Route path="resources/:domainId" element={<ResourceDomain />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
