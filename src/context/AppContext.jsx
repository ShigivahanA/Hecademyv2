import axios from "axios";
import { createContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "./ToastContext";
import humanizeDuration from "humanize-duration";
import jsPDF from "jspdf";
import { assets } from '../assets/assets'

export const AppContext = createContext()

export const AppContextProvider = (props) => {

  const backendUrl = import.meta.env.VITE_BACKEND_URL
  const pybackendUrl = import.meta.env.VITE_PYBACKEND_URL
  const currency = import.meta.env.VITE_CURRENCY

  const navigate = useNavigate()

  // Auth States
  const [token, setToken] = useState(localStorage.getItem('token') || '')
  const [userData, setUserData] = useState(null)
  const [isEducator, setIsEducator] = useState(false)
  const [loadingUser, setLoadingUser] = useState(true)


  const [recommendations, setRecommendations] = useState([]);
  const [loadingRecommendations, setLoadingRecommendations] = useState(false);
  const [allCourses, setAllCourses] = useState([])
  const [enrolledCourses, setEnrolledCourses] = useState([])
  const [pendingCourses, setPendingCourses] = useState([])
  const [certificates, setCertificates] = useState([]);

  // Get Token function for internal use (compatible with old calls)
  const getToken = async () => token;

  // Logout Function
  const logout = () => {
    setToken('')
    setUserData(null)
    setIsEducator(false)
    localStorage.removeItem('token')
    navigate('/')
    toast.info("Session Terminated")
  }

  // Fetch All Courses
  const fetchAllCourses = async () => {
    try {
      const { data } = await axios.get(backendUrl + '/api/course/all');
      if (data.success) {
        setAllCourses(data.courses)
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  // Fetch UserData 
  const fetchUserData = async () => {
    try {
      if (!token) {
        setUserData(null);
        setIsEducator(false);
        setLoadingUser(false);
        return;
      }

      const { data } = await axios.get(backendUrl + '/api/user/data', {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (data.success) {
        setUserData(data.user);
        setIsEducator(data.user.role === 'educator');
      } else {
        // If token is invalid/expired
        logout();
      }
    } catch (error) {
      logout();
    } finally {
      setLoadingUser(false);
    }
  };


  // Fetch User Enrolled Courses
  const fetchUserEnrolledCourses = async () => {
    if (!token) return;
    try {
      const { data } = await axios.get(backendUrl + '/api/user/enrolled-courses',
        { headers: { Authorization: `Bearer ${token}` } })

      if (data.success) {
        setEnrolledCourses(data.enrolledCourses.reverse())
        setPendingCourses(data.pendingCourses || [])
        setUserData(prev => ({
          ...prev,
          pendingCourses: data.pendingCourses || []
        }))
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      console.error(error)
    }
  }

  // Function to Calculate Course Chapter Time
  const calculateChapterTime = (chapter) => {

    let time = 0

    chapter.chapterContent.map((lecture) => time += lecture.lectureDuration)

    return humanizeDuration(time * 60 * 1000, { units: ["h", "m"] })

  }

  // Function to Calculate Course Duration
  const calculateCourseDuration = (course) => {

    let time = 0

    course.courseContent.map(
      (chapter) => chapter.chapterContent.map(
        (lecture) => time += lecture.lectureDuration
      )
    )

    return humanizeDuration(time * 60 * 1000, { units: ["h", "m"] })

  }

  const calculateRating = (course) => {
    const ratings = Array.isArray(course.courseRatings)
      ? course.courseRatings
      : [];

    if (ratings.length === 0) return 0;

    const totalRating = ratings.reduce((sum, r) => sum + (r.rating || 0), 0);
    return Math.round(totalRating / ratings.length);
  };


  const calculateNoOfLectures = (course) => {
    let totalLectures = 0;
    course.courseContent.forEach(chapter => {
      if (Array.isArray(chapter.chapterContent)) {
        totalLectures += chapter.chapterContent.length;
      }
    });
    return totalLectures;
  }


  useEffect(() => {
    fetchAllCourses()
  }, [])

  // Fetch User's Data if User is Logged In
  useEffect(() => {
    if (token) {
      fetchUserData()
      fetchUserEnrolledCourses()
      fetchCertificates();
    } else {
      setUserData(null);
      setLoadingUser(false);
    }
  }, [token])
  const fetchRecommendations = async () => {
    try {
      setLoadingRecommendations(true);
      const token = await getToken();
      if (!token) return;

      const { data } = await axios.post(
        `${backendUrl}/api/recommendations/user`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (!data.success && pybackendUrl) {
        console.warn("⚠️ Node recommender unavailable — hitting Python directly...");
        const userResponse = await axios.get(`${backendUrl}/api/user/data`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        const courseResponse = await axios.get(`${backendUrl}/api/course/all`);
        const { user } = userResponse.data;
        const { courses } = courseResponse.data;

        const { data: pyData } = await axios.post(`${pybackendUrl}/recommend`, {
          user,
          courses,
        });

        if (pyData.success && pyData.recommended?.length > 0) {
          setRecommendations(pyData.recommended);
          return;
        }
      }

      if (data.success && data.recommended?.length > 0) {
        setRecommendations(data.recommended);
      } else {
        console.warn("⚠️ No personalized matches found — using fallback recommendations.");
        setRecommendations([]);
      }
    } catch (error) {
      console.error("❌ Recommendation error:", error.message);
      toast.error("Failed to fetch recommendations.");

      // ✅ This line ensures CoursesList detects a failure
      throw error;
    } finally {
      setLoadingRecommendations(false);
    }
  };



  useEffect(() => {
    if (userData && !isEducator) {
      const hasPrefs =
        userData.preferences &&
        (userData.preferences.topics?.length > 0 ||
          userData.preferences.goals?.length > 0);

      if (hasPrefs) {
        fetchRecommendations();
      } else {
        console.log("⚠️ Skipping recommendation fetch — no preferences found yet.");
        setRecommendations([]);
      }
    }
  }, [userData?.preferences, isEducator]);

  const fetchCertificates = async () => {
    try {
      const token = await getToken();
      const { data } = await axios.get(
        backendUrl + "/api/certificates/my-certificates",
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (data.success) {
        setCertificates(data.certificates);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  // ✅ Update user progress (send lecture duration too)
  const updateUserCourseProgress = async (courseId, lectureId, duration) => {
    try {
      const token = await getToken();
      if (!token) return;

      const { data } = await axios.post(
        backendUrl + "/api/user/update-course-progress",
        {
          courseId,
          lectureId,
          duration: duration || 0, // lectureDuration in minutes
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (data.success) {
        console.log("✅ Progress updated:", data.message);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };



  const generateCertificateForCourse = async (course, user) => {
    try {
      if (!course || !user) return;

      const token = await getToken();
      if (!token) return;

      const userName = user.name || "Student";
      const courseName = course.courseTitle || "Unnamed Course";
      const issueDate = new Date().toLocaleDateString();

      // Step 1: Create base doc
      const doc = new jsPDF("landscape", "pt", "a4");
      doc.addImage(assets.certificateTemplate, "PNG", 0, 0, 842, 595);

      doc.setFont("helvetica", "bold");
      doc.setFontSize(28);
      doc.text(userName, 478, 265, { align: "center" });

      doc.setFont("helvetica", "bold");
      doc.setFontSize(22);
      doc.text(courseName, 475, 355, { align: "center" });

      doc.setFont("helvetica", "italic");
      doc.setFontSize(14);
      doc.text(issueDate, 270, 47, { align: "center" });

      // Step 2: Convert to PNG for backend upload
      const imgData = doc.output("datauristring");
      const pngBlob = await (await fetch(imgData)).blob();
      const pngFile = new File([pngBlob], "certificate.png", { type: "image/png" });

      const formData = new FormData();
      formData.append("courseId", course._id);
      formData.append("certificateFile", pngFile);

      // Step 3: Upload to backend → Cloudinary
      const { data } = await axios.post(backendUrl + "/api/certificates/issue", formData, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (data.success) {
        toast.success("Certificate issued!");
        fetchCertificates();
        return data.certificate;
      } else {
        toast.error(data.message);
      }
    } catch (err) {
      toast.error("Certificate generation failed: " + err.message);
    }
  };

  const fetchLeaderboard = async () => {
    try {
      const token = await getToken();
      const { data } = await axios.get(`${backendUrl}/api/user/leaderboard`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return data.leaderboard || [];
    } catch (error) {
      toast.error(error.message);
      return [];
    }
  };



  const value = {
    backendUrl, currency, navigate,
    userData, setUserData, token, setToken, logout, getToken,
    allCourses, fetchAllCourses, pendingCourses,
    enrolledCourses, fetchUserEnrolledCourses,
    calculateChapterTime, calculateCourseDuration,
    calculateRating, calculateNoOfLectures,
    isEducator, setIsEducator, recommendations,
    fetchRecommendations, certificates, fetchCertificates, fetchUserData,
    generateCertificateForCourse, loadingUser, updateUserCourseProgress, fetchLeaderboard, loadingRecommendations,
  }


  return (
    <AppContext.Provider value={value}>
      {props.children}
    </AppContext.Provider>
  )

}
