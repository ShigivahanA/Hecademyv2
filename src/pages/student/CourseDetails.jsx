import React, { useContext, useEffect, useState } from 'react';
import Footer from '../../components/student/Footer';
import { assets } from '../../assets/assets';
import { Link, useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AppContext } from '../../context/AppContext';
import { toast } from "../../context/ToastContext";
import humanizeDuration from 'humanize-duration'
import YouTube from 'react-youtube';
import { useAuth, useUser } from '@clerk/clerk-react';
import Loading from '../../components/student/Loading';
import { ChevronDown, Play, Clock, BookOpen, Star, ShieldCheck, Share2, Award, Zap, Database } from 'lucide-react';

const CourseDetails = () => {

  const { id } = useParams()
  const navigate = useNavigate();
  const { user } = useUser();

  const [courseData, setCourseData] = useState(null)
  const [playerData, setPlayerData] = useState(null)
  const [isAlreadyEnrolled, setIsAlreadyEnrolled] = useState(false)
  const [reviewUsers, setReviewUsers] = useState({});
  const [openSections, setOpenSections] = useState({ 0: true });

  const { backendUrl, currency, userData, calculateChapterTime, calculateCourseDuration, calculateRating, calculateNoOfLectures, isEducator, loadingUser } = useContext(AppContext)
  const { getToken } = useAuth()

  const fetchCourseData = async () => {
    try {
      const { data } = await axios.get(backendUrl + '/api/course/' + id)
      if (data.success) {
        setCourseData(data.courseData)
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  useEffect(() => {
    const fetchReviewUsers = async () => {
      if (!courseData || !courseData.courseRatings?.length) return;
      const userIds = courseData.courseRatings.map(r => r.userId).filter(Boolean);
      if (userIds.length === 0) return;

      try {
        const { data } = await axios.post(
          `${backendUrl}/api/user/get-users-by-ids`,
          { userIds }
        );
        if (data.success) {
          const userMap = {};
          data.users.forEach(u => {
            userMap[u._id] = u;
          });
          setReviewUsers(userMap);
        }
      } catch (err) {
        console.error("Error fetching reviewer details:", err.message);
      }
    };
    fetchReviewUsers();
  }, [courseData]);

  const toggleSection = (index) => {
    setOpenSections((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const enrollCourse = async () => {
    try {
      if (!userData) {
        return toast.warn('Login to Enroll')
      }
      if (isAlreadyEnrolled) {
        return toast.warn('Already Enrolled')
      }
      if (isEducator) {
        return toast.warn('Educator account detected.')
      }

      const token = await getToken();
      const { data } = await axios.post(backendUrl + '/api/user/purchase',
        { courseId: courseData._id },
        { headers: { Authorization: `Bearer ${token}` } }
      )

      if (data.success) {
        const { session_url } = data
        window.location.replace(session_url)
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  useEffect(() => {
    fetchCourseData()
    window.scrollTo(0, 0);
  }, [id])

  useEffect(() => {
    if (userData && courseData) {
      setIsAlreadyEnrolled(userData.enrolledCourses.includes(courseData._id))
    }
  }, [userData, courseData])

  if (!courseData || loadingUser) return <Loading />;

  const rating = calculateRating(courseData);

  return (
    <div className="bg-[#F5F5F7] min-h-screen">
      <div className="relative md:px-36 px-6 py-12 lg:py-20">

        {/* Environment Header */}
        <div className="flex flex-col gap-2 mb-16 border-b-4 border-[#1D1616] pb-10">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 bg-[#D84040]"></span>
            <span className="text-[10px] font-black uppercase tracking-[0.5em] text-[#1D1616]/40">ARCHIVE_FILE // COURSE_UPLINK</span>
          </div>
          <h1 className="text-3xl md:text-6xl font-black uppercase italic tracking-tighter text-[#1D1616] leading-tight">
            {courseData.courseTitle.split(' ').map((word, i) => (
              <span key={i} className={i % 2 === 1 ? 'text-[#D84040]' : ''}>{word} </span>
            ))}
          </h1>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-6">
            <div className="flex items-center gap-2 px-3 py-1 bg-[#1D1616] text-white text-[9px] font-black uppercase tracking-widest italic">
              RATING: {rating} / 5.0
            </div>
            <div className="flex items-center gap-2 px-3 py-1 border-2 border-[#1D1616] text-[#1D1616] text-[9px] font-black uppercase tracking-widest italic">
              ENROLLED: {courseData.enrolledStudents.length} UNITS
            </div>
            <div className="flex items-center gap-2 text-[10px] font-bold uppercase text-gray-400">
              <span onClick={() => navigate("/")} className="hover:text-[#D84040] cursor-pointer">ROOT</span>
              <span>/</span>
              <span onClick={() => navigate("/course-list")} className="hover:text-[#D84040] cursor-pointer">CATALOG</span>
              <span>/</span>
              <span className="opacity-40 whitespace-nowrap overflow-hidden text-ellipsis max-w-[150px]">{courseData.courseTitle}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">

          {/* Main Content: The Archive Data */}
          <div className="lg:col-span-7 space-y-20 order-2 lg:order-1">

            {/* Abstract Module */}
            <section>
              <div className="flex items-center gap-4 mb-8">
                <h2 className="text-2xl font-black uppercase italic text-[#1D1616]">ABSTRACT</h2>
                <div className="h-px flex-grow bg-[#1D1616]/10"></div>
              </div>
              <p className="text-lg md:text-xl font-bold leading-relaxed text-gray-500 uppercase border-l-8 border-[#D84040] pl-8"
                dangerouslySetInnerHTML={{ __html: courseData.courseDescription.split(".")[0] + "." }}>
              </p>

              <div className="mt-8 flex items-center gap-4">
                <div className="w-12 h-12 border-2 border-[#1D1616] p-1">
                  <img src={courseData.educator.imageUrl || assets.profile_icon} className="w-full h-full object-cover grayscale" alt="Educator" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[9px] font-black uppercase opacity-40 italic">LEAD_INSTRUCTOR</span>
                  <Link to={`/educator/${courseData.educator._id}`} className="text-sm font-black uppercase text-[#1D1616] hover:text-[#D84040] transition-colors underline">
                    {courseData.educator.name}
                  </Link>
                </div>
              </div>
            </section>

            {/* Structure Module (The Timeline) */}
            <section>
              <div className="flex items-center gap-4 mb-10">
                <h2 className="text-2xl font-black uppercase italic text-[#1D1616]">SYSTEM_STRUCTURE</h2>
                <div className="h-px flex-grow bg-[#1D1616]/10"></div>
              </div>

              <div className="space-y-4">
                {courseData.courseContent.map((chapter, index) => (
                  <div key={index} className="bg-white border-4 border-[#1D1616] group transition-all">
                    <div
                      className="flex items-center justify-between p-4 md:p-6 cursor-pointer select-none gap-4"
                      onClick={() => toggleSection(index)}
                    >
                      <div className="flex items-center gap-4 md:gap-6 min-w-0">
                        <div className="w-10 h-10 shrink-0 flex items-center justify-center border-2 border-[#1D1616] group-hover:bg-[#1D1616] group-hover:text-white transition-all font-black italic text-sm">
                          0{index + 1}
                        </div>
                        <div className="flex flex-col min-w-0">
                          <span className="text-[10px] font-black uppercase tracking-widest text-[#D84040]">CHAPTER_NODE</span>
                          <h3 className="font-black md:text-lg text-[#1D1616] uppercase truncate">{chapter.chapterTitle}</h3>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 md:gap-6 shrink-0">
                        <span className="hidden sm:block text-[10px] font-black uppercase opacity-20 whitespace-nowrap">{chapter.chapterContent.length} LECTURES // {calculateChapterTime(chapter)}</span>
                        <ChevronDown className={`w-5 h-5 transition-transform duration-500 ${openSections[index] ? "rotate-180" : ""}`} />
                      </div>
                    </div>

                    <div className={`overflow-hidden transition-all duration-500 ease-in-out ${openSections[index] ? "max-h-[1200px] border-t-4 border-[#1D1616]" : "max-h-0"}`} >
                      <div className="p-1 md:p-2 space-y-1 bg-[#F5F5F7]">
                        {chapter.chapterContent.map((lecture, i) => (
                          <div key={i} className="bg-white p-3 md:p-4 flex flex-col sm:flex-row sm:items-center justify-between hover:bg-[#1D1616]/5 transition-colors gap-3">
                            <div className="flex items-center gap-4 min-w-0">
                              <Play className="w-4 h-4 text-[#D84040] shrink-0" />
                              <span className="text-xs font-black uppercase text-[#1D1616] truncate">{lecture.lectureTitle}</span>
                            </div>
                            <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0 border-t sm:border-t-0 border-[#1D1616]/5 pt-2 sm:pt-0">
                              {lecture.isPreviewFree && (
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setPlayerData({ videoId: lecture.lectureUrl.split('/').pop() });
                                    window.scrollTo({ top: 0, behavior: 'smooth' });
                                  }}
                                  className="text-[9px] font-black uppercase px-2 py-1 bg-[#D84040] text-white hover:bg-[#1D1616] transition-colors"
                                >
                                  PREVIEW
                                </button>
                              )}
                              <span className="text-[10px] font-bold text-gray-400 uppercase whitespace-nowrap">{humanizeDuration(lecture.lectureDuration * 60 * 1000, { units: ['h', 'm'] })}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Comprehensive Documentation */}
            <section>
              <div className="flex items-center gap-4 mb-8">
                <h2 className="text-2xl font-black uppercase italic text-[#1D1616]">FULL_DOCUMENTATION</h2>
                <div className="h-px flex-grow bg-[#1D1616]/10"></div>
              </div>
              <div className="bg-white border-2 border-[#1D1616]/10 p-10 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                  <BookOpen className="w-24 h-24" />
                </div>
                <div className="rich-text font-bold text-gray-400 text-sm md:text-base leading-loose text-justify uppercase space-y-6 relative z-10"
                  dangerouslySetInnerHTML={{ __html: courseData.courseDescription }}>
                </div>
              </div>
            </section>

            {/* Peer Evaluation (Reviews) */}
            {courseData.courseRatings && courseData.courseRatings.length > 0 && (
              <section>
                <div className="flex items-center gap-4 mb-10">
                  <h2 className="text-2xl font-black uppercase italic text-[#1D1616]">PEER_EVALUATION</h2>
                  <div className="h-px flex-grow bg-[#1D1616]/10"></div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {courseData.courseRatings
                    .filter((r) => r.feedback && r.feedback.trim() !== "" && !r.hidden)
                    .map((r, i) => {
                      const reviewer = reviewUsers[r.userId];
                      return (
                        <div key={i} className="bg-white border-2 border-[#1D1616]/10 p-6 flex flex-col gap-4 relative group hover:border-[#D84040] transition-colors">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-full border border-[#1D1616]/20 p-0.5">
                                <img src={reviewer?.imageUrl || assets.profile_icon} className="w-full h-full rounded-full grayscale" alt="" />
                              </div>
                              <span className="text-[10px] font-black uppercase text-[#1D1616]">{reviewer?.name || "ANONYMOUS_UNIT"}</span>
                            </div>
                            <span className="text-[8px] font-black opacity-30 italic">{r.date ? new Date(r.date).toLocaleDateString() : ""}</span>
                          </div>
                          <p className="text-[11px] font-bold text-gray-400 leading-relaxed uppercase italic">"{r.feedback}"</p>
                          <div className="flex gap-1">
                            {[...Array(5)].map((_, starIdx) => (
                              <div key={starIdx} className={`w-3 h-1 ${starIdx < 4 ? 'bg-[#D84040]' : 'bg-[#1D1616]/10'}`}></div>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                </div>
              </section>
            )}

          </div>

          {/* Sidebar Area: The Vault Node */}
          <div className="lg:col-span-5 order-1 lg:order-2">
            <div className="sticky top-12 space-y-12">

              {/* Primary Vault Card */}
              <div className="bg-[#1D1616] p-1 border-4 border-[#1D1616] shadow-[16px_16px_0_0_#D84040] group">
                <div className="relative overflow-hidden aspect-video bg-black">
                  {playerData ? (
                    <YouTube
                      videoId={playerData.videoId}
                      opts={{ playerVars: { autoplay: 1, mute: 1, rel: 0, modestbranding: 1 } }}
                      iframeClassName="w-full h-full"
                      onReady={(event) => {
                        const player = event.target;
                        let intervalId = setInterval(() => {
                          if (player.getCurrentTime && player.getCurrentTime() >= 180) {
                            player.pauseVideo();
                            toast.info("Vault Lock: Preview limit reached!");
                            clearInterval(intervalId);
                            setPlayerData(null);
                          }
                        }, 1000);
                      }}
                    />
                  ) : (
                    <div className="relative w-full h-full">
                      <img src={courseData.courseThumbnail} className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700" alt="" />
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40">
                        <div className="w-16 h-16 rounded-full border-4 border-white flex items-center justify-center">
                          <Play className="w-6 h-6 text-white ml-1 fill-white" />
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="bg-white p-8 space-y-8">
                  <div className="flex items-center gap-3 px-3 py-2 bg-[#D84040]/10 border-l-4 border-[#D84040]">
                    <Clock className="w-4 h-4 text-[#D84040]" />
                    <span className="text-[10px] font-black uppercase text-[#D84040] tracking-widest">TIME_WINDOW_REMAINING: 5 DAYS</span>
                  </div>

                  <div className="flex items-end gap-3">
                    <span className="text-5xl font-black italic text-[#1D1616] leading-none tracking-tighter">
                      {currency}{(courseData.coursePrice - courseData.discount * courseData.coursePrice / 100).toFixed(0)}
                    </span>
                    <div className="flex flex-col mb-1">
                      <span className="text-sm font-black text-gray-300 line-through leading-none">{currency}{courseData.coursePrice}</span>
                      <span className="text-[10px] font-black text-[#D84040] uppercase tracking-widest">SAVE {courseData.discount}%</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 pb-8 border-b-2 border-[#1D1616]/5">
                    <div className="flex flex-col">
                      <span className="text-[8px] font-black uppercase opacity-40 mb-1">DATA_SIZE</span>
                      <div className="flex items-center gap-2">
                        <Clock className="w-3 h-3 text-[#1D1616]" />
                        <span className="text-[11px] font-black uppercase">{calculateCourseDuration(courseData)}</span>
                      </div>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[8px] font-black uppercase opacity-40 mb-1">MODULE_COUNT</span>
                      <div className="flex items-center gap-2">
                        <BookOpen className="w-3 h-3 text-[#1D1616]" />
                        <span className="text-[11px] font-black uppercase">{calculateNoOfLectures(courseData)} UNITS</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {!isEducator && (
                      <button
                        onClick={enrollCourse}
                        className={`w-full py-5 font-black uppercase tracking-[0.4em] text-sm transition-all border-4 border-[#1D1616] ${isAlreadyEnrolled
                          ? "bg-white text-[#1D1616] cursor-not-allowed opacity-50"
                          : "bg-[#1D1616] text-white hover:bg-[#D84040] hover:border-[#D84040] shadow-[8px_8px_0_0_#D84040] hover:shadow-[12px_12px_0_0_#1D1616] active:translate-y-0 active:shadow-none"
                          }`}
                      >
                        {isAlreadyEnrolled ? "ENROLLED_STABLE" : "INITIALIZE_PATH"}
                      </button>
                    )}
                    <button className="w-full py-4 border-2 border-[#1D1616]/10 text-[10px] font-black uppercase tracking-widest hover:border-[#1D1616] transition-all flex items-center justify-center gap-3">
                      <Share2 className="w-3 h-3" /> BROADCAST_NODE
                    </button>
                  </div>

                  <div className="pt-6 space-y-4">
                    <h4 className="text-xs font-black uppercase tracking-widest text-[#1D1616] border-b border-[#1D1616]/10 pb-2">VAULT_INCLUSIONS</h4>
                    <ul className="space-y-3">
                      {[
                        { icon: <ShieldCheck className="w-3 h-3" />, label: "LIFETIME_SERVER_ACCESS" },
                        { icon: <Zap className="w-3 h-3" />, label: "HANDS_ON_DEPLOYMENT" },
                        { icon: <Award className="w-3 h-3" />, label: "VERIFIED_COMPLETION_HASH" },
                        { icon: <Database className="w-3 h-3" />, label: "RAW_RESOURCES_FETCH" }
                      ].map((item, i) => (
                        <li key={i} className="flex items-center gap-3 text-[9px] font-black uppercase text-gray-400 group/item">
                          <span className="text-[#D84040] group-hover/item:scale-125 transition-transform">{item.icon}</span>
                          <span className="group-hover/item:text-[#1D1616] transition-colors">{item.label}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Auxiliary Telemetry HUD */}
              <div className="hidden lg:block p-6 border-4 border-[#1D1616] bg-white space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-black uppercase opacity-40">UPLINK_STATUS</span>
                  <span className="text-[10px] font-black text-green-600 animate-pulse">● STABLE_LINK</span>
                </div>
                <div className="flex gap-1 h-1 w-full bg-[#1D1616]/5">
                  <div className="h-full bg-[#D84040]" style={{ width: '85%' }}></div>
                </div>
                <p className="text-[8px] font-black uppercase opacity-40 leading-tight">
                  ENCRYPTION: AES_256 <br />
                  DATA_CENTER: GLOBAL_NODE_01 <br />
                  LATENCY: 14MS
                </p>
              </div>

            </div>
          </div>

        </div>

      </div>
      <Footer />
    </div>
  );
};

export default CourseDetails;
