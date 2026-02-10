import React, { useEffect, useState, useContext } from 'react'
import { Routes, Route, useMatch } from 'react-router-dom'
import Navbar from './components/student/Navbar'
import Home from './pages/student/Home'
import CourseDetails from './pages/student/CourseDetails'
import CoursesList from './pages/student/CoursesList'
import Dashboard from './pages/educator/Dashboard'
import AddCourse from './pages/educator/AddCourse'
import MyCourses from './pages/educator/MyCourses'
import StudentsEnrolled from './pages/educator/StudentsEnrolled'
import Educator from './pages/educator/Educator'
import 'quill/dist/quill.snow.css'
import { ToastProvider } from './context/ToastContext'
import Player from './pages/student/Player'
import LessonPlayer from './pages/student/LessonPlayer'
import MyEnrollments from './pages/student/MyEnrollments'
import Loading from './components/student/Loading'
import VerifyCertificate from './pages/student/VerifyCertificate'
import CodeEditor from "./pages/student/CodeEditor";
import StudentDashboard from './pages/student/Dashboard'
import Leaderboard from "./pages/student/Leaderboard";
import StudentQuestions from "./pages/educator/StudentQuestions";
import ManageQuiz from './pages/educator/manage-quiz'
import About from './pages/student/About';
import Contact from './pages/student/Contact';
import PrivacyPolicy from './pages/student/PrivacyPolicy';
import Feedback from "./pages/student/Feedback";
import ManageFeedback from './pages/educator/ManageFeedback';
import ManageCourse from './pages/educator/ManageCourse'
import SentimentChart from './pages/educator/SentimentChart'
import PublishBlog from './pages/educator/PublishBlog'
import ManageBlogs from './pages/educator/ManageBlogs'
import BlogDetail from './pages/student/BlogDetail'
import EducatorCourses from './pages/student/EducatorCourses'
import TracksPage from './pages/student/TracksPage'
import TrackDetail from './pages/student/TrackDetail'
import AITutorWidget from './components/student/AITutorWidget'
import Blogs from './pages/student/Blogs'
import NotFound from './pages/student/NotFound'

import { AppContext } from './context/AppContext'

import Login from './pages/student/Login'
import Signup from './pages/student/Signup'
import VerifyOtp from './pages/student/VerifyOtp'
import ForgotPassword from './pages/student/ForgotPassword'
import ResetPassword from './pages/student/ResetPassword'
import Profile from './pages/student/Profile'

const App = () => {
  const { userData } = useContext(AppContext)
  const isEducatorRoute = useMatch('/educator/*')
  const [showLoader, setShowLoader] = useState(true)
  const [fadeOut, setFadeOut] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setFadeOut(true)
      setTimeout(() => setShowLoader(false), 600)
    }, 1500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <ToastProvider>
      <div className="text-default min-h-screen bg-[#B0E0E6] relative">
        {showLoader && (
          <div
            className={`fixed inset-0 z-50 bg-[#B0E0E6] flex items-center justify-center transition-opacity duration-600 ${fadeOut ? 'opacity-0' : 'opacity-100'}`}
          >
            <Loading />
          </div>
        )}
        {/* App Content */}
        <div className={`${showLoader ? 'opacity-0' : 'opacity-100 animate-fadeIn'}`}>
          {!isEducatorRoute && <Navbar />}
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/course/:id" element={<CourseDetails />} />
            <Route path="/course-list" element={<CoursesList />} />
            <Route path="/course-list/:input" element={<CoursesList />} />
            <Route path="/my-enrollments" element={<MyEnrollments />} />
            <Route path="/dashboard" element={<StudentDashboard />} />
            <Route path="/player/:courseId" element={<Player />} />
            <Route path="/lesson/:courseId/:lectureId" element={<LessonPlayer />} />
            <Route path="/loading/:path" element={<Loading />} />

            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/verify-otp" element={<VerifyOtp />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password" element={<ResetPassword />} />
            <Route path="/profile" element={<Profile />} />

            <Route path="/educator" element={<Educator />}>
              <Route path="/educator" element={<Dashboard />} />
              <Route path="add-course" element={<AddCourse />} />
              <Route path="my-courses" element={<MyCourses />} />
              <Route path="student-enrolled" element={<StudentsEnrolled />} />
              <Route path="student-questions" element={<StudentQuestions />} />
              <Route path="manage-quiz" element={<ManageQuiz />} />
              <Route path="manage-feedback" element={<ManageFeedback />} />
              <Route path="manage-courses" element={<ManageCourse />} />
              <Route path="feedback-analysis" element={<SentimentChart />} />
              <Route path="publish-blog" element={<PublishBlog />} />
              <Route path="manage-blogs" element={<ManageBlogs />} />
            </Route>
            <Route path="/verify/:id" element={<VerifyCertificate />} />
            <Route path="/code-editor" element={<CodeEditor />} />
            <Route path="/leaderboard" element={<Leaderboard />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/feedback/:courseId" element={<Feedback />} />
            <Route path="/educator/:id" element={<EducatorCourses />} />
            <Route path="/tracks" element={<TracksPage />} />
            <Route path="/tracks/:id" element={<TrackDetail />} />
            <Route path="/blogs" element={<Blogs />} />
            <Route path="/blogs/:blogId" element={<BlogDetail />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          <AITutorWidget />
        </div>

        <style>
          {`
            @keyframes fadeIn {
              from { opacity: 0; transform: translateY(10px); }
              to { opacity: 1; transform: translateY(0); }
            }
            .animate-fadeIn {
              animation: fadeIn 0.6s ease-out;
            }
          `}
        </style>
      </div>
    </ToastProvider>
  )
}

export default App
