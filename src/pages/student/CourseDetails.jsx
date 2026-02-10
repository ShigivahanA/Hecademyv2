import React, { useContext, useEffect, useState, useRef } from 'react';
import Footer from '../../components/student/Footer';
import { assets } from '../../assets/assets';
import { Link, useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AppContext } from '../../context/AppContext';
import { toast } from "../../context/ToastContext";
import humanizeDuration from 'humanize-duration'
import YouTube from 'react-youtube';
import Loading from '../../components/student/Loading';
import {
  ChevronDown,
  Play,
  Clock,
  Star,
  ShieldCheck,
  Share2,
  Award,
  Zap,
  Database,
  Users,
  CheckCircle,
  Layout,
  ArrowRight,
  Monitor,
  Layers,
  Sparkles,
  ChevronRight,
  BookOpen
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const CourseDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate();

  const [courseData, setCourseData] = useState(null)
  const [playerData, setPlayerData] = useState(null)
  const [isAlreadyEnrolled, setIsAlreadyEnrolled] = useState(false)
  const [reviewUsers, setReviewUsers] = useState({});
  const [openSections, setOpenSections] = useState({ 0: true });

  const {
    backendUrl,
    currency,
    userData,
    calculateChapterTime,
    calculateCourseDuration,
    calculateRating,
    calculateNoOfLectures,
    isEducator,
    loadingUser,
    token
  } = useContext(AppContext)

  const getToken = () => token;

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
      if (!token) {
        navigate('/login');
        return;
      }
      if (isAlreadyEnrolled) {
        return navigate(`/player/${courseData._id}`);
      }
      if (isEducator) {
        return toast.warn('Educators cannot enroll in student courses.')
      }

      const activeToken = await getToken();
      const { data } = await axios.post(backendUrl + '/api/user/purchase',
        { courseId: courseData._id },
        { headers: { Authorization: `Bearer ${activeToken}` } }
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
    <div className="bg-[#B0E0E6]/10 min-h-screen selection:bg-[#4B87F8]/10 selection:text-[#4B87F8] overflow-x-hidden">

      {/* 🏔️ COMPACT HERO SECTION */}
      <section className="relative pt-12 pb-12 lg:pt-20 lg:pb-20 overflow-hidden bg-white/50 backdrop-blur-sm">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-[#4B87F8]/5 -skew-x-12 translate-x-1/2 pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">

            {/* Title Block */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-3 bg-white px-3 py-1.5 border border-[#4B87F8]/10 rounded-lg shadow-sm">
                <Sparkles size={14} className="text-[#FFD700]" />
                <span className="text-[9px] font-black uppercase tracking-[0.3em] text-[#4B87F8]">Featured Path</span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black uppercase italic tracking-tighter leading-[0.9] text-[#1D1616]">
                {courseData.courseTitle}
              </h1>

              <div className="flex flex-wrap items-center gap-6">
                <div className="flex items-center gap-2">
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} className={i < rating ? "text-[#FFD700] fill-[#FFD700]" : "text-[#4B87F8]/10"} />
                    ))}
                  </div>
                  <span className="text-lg font-black text-[#1D1616] italic">{rating}.0</span>
                </div>

                <div className="flex items-center gap-3 text-[#4B87F8]">
                  <Users size={16} />
                  <span className="text-[10px] font-black uppercase tracking-widest">{courseData.enrolledStudents.length} Students</span>
                </div>

                <div className="flex items-center gap-3 text-[#4B87F8]">
                  <Clock size={16} />
                  <span className="text-[10px] font-black uppercase tracking-widest">{calculateCourseDuration(courseData)}</span>
                </div>
              </div>

              <div className="p-8 bg-white border-2 border-[#4B87F8] rounded-3xl shadow-[8px_8px_0_0_#4B87F8] relative overflow-hidden group">
                <p className="text-base md:text-lg font-bold text-[#1D1616]/60 leading-relaxed uppercase italic relative z-10" dangerouslySetInnerHTML={{ __html: courseData.courseDescription.split('.')[0] + '.' }} />
              </div>
            </div>

            {/* Video Preview Block */}
            <div className="lg:col-span-5">
              <div className="relative group">
                <div className="relative aspect-video bg-[#1D1616] rounded-3xl border-4 border-white shadow-xl overflow-hidden active:scale-[0.98] transition-all">
                  {playerData ? (
                    <YouTube
                      videoId={playerData.videoId}
                      opts={{ playerVars: { autoplay: 1, mute: 1, rel: 0, modestbranding: 1 } }}
                      iframeClassName="w-full h-full"
                    />
                  ) : (
                    <div className="w-full h-full relative cursor-pointer" onClick={() => setPlayerData({ videoId: courseData.courseContent[0]?.chapterContent[0]?.lectureUrl.split('/').pop() })}>
                      <img src={courseData.courseThumbnail} className="w-full h-full object-cover opacity-70 group-hover:scale-105 transition-all duration-700" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-16 h-16 bg-white rounded-2xl shadow-xl flex items-center justify-center text-[#4B87F8]">
                          <Play size={24} className="fill-current ml-1" />
                        </div>
                      </div>
                      <div className="absolute bottom-6 left-6 px-4 py-1.5 bg-[#FFD700] text-[#1D1616] text-[8px] font-black uppercase rounded-lg border border-white shadow-md font-sans">Free Preview</div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 🛳️ MAIN CONTENT HUB */}
      <main className="max-w-7xl mx-auto px-6 lg:px-12 py-16 grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">

        {/* Left Column */}
        <div className="lg:col-span-7 space-y-16">

          <section className="space-y-6">
            <div className="flex items-center gap-4">
              <h2 className="text-xl font-black uppercase italic text-[#1D1616] tracking-tight">Overview</h2>
              <div className="h-0.5 flex-grow bg-[#4B87F8]/10 rounded-full"></div>
            </div>
            <div
              className="text-base md:text-lg font-bold text-[#1D1616]/40 leading-relaxed uppercase italic space-y-6"
              dangerouslySetInnerHTML={{ __html: courseData.courseDescription }}
            />
          </section>

          <section className="space-y-8">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-black uppercase italic text-[#1D1616] tracking-tight">Curriculum</h2>
              <span className="text-[9px] font-black text-[#4B87F8] uppercase tracking-widest italic">{calculateNoOfLectures(courseData)} Lessons</span>
            </div>

            <div className="space-y-4">
              {courseData.courseContent.map((chapter, index) => (
                <div key={index} className="bg-white border-2 border-[#4B87F8]/5 rounded-2xl overflow-hidden transition-all duration-300">
                  <div
                    className="flex items-center justify-between p-6 cursor-pointer gap-6 hover:bg-[#B0E0E6]/5"
                    onClick={() => toggleSection(index)}
                  >
                    <div className="flex items-center gap-6">
                      <span className="text-2xl font-black italic text-[#4B87F8]/20 group-hover:text-[#4B87F8]/40 transition-colors">0{index + 1}</span>
                      <div className="space-y-1">
                        <h3 className="text-sm md:text-base font-black uppercase italic text-[#1D1616] tracking-tight">{chapter.chapterTitle}</h3>
                        <div className="flex items-center gap-3 text-[9px] font-black uppercase tracking-widest text-[#4B87F8]/40 italic">
                          <span>{calculateChapterTime(chapter)}</span>
                          <span className="w-1 h-1 rounded-full bg-[#B0E0E6]"></span>
                          <span>{chapter.chapterContent.length} Lessons</span>
                        </div>
                      </div>
                    </div>
                    <div className={`w-8 h-8 rounded-lg border-2 flex items-center justify-center transition-all duration-300
                      ${openSections[index] ? 'bg-[#4B87F8] border-[#4B87F8] text-white shadow-md' : 'bg-white border-[#4B87F8]/10 text-[#4B87F8]'}
                    `}>
                      <ChevronDown size={14} className={`transition-transform duration-300 ${openSections[index] ? 'rotate-180' : ''}`} />
                    </div>
                  </div>

                  <AnimatePresence>
                    {openSections[index] && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="bg-[#B0E0E6]/5 border-t border-[#4B87F8]/5"
                      >
                        <div className="p-4 space-y-2">
                          {chapter.chapterContent.map((lecture, i) => (
                            <div key={i} className="bg-white p-4 rounded-xl border border-transparent hover:border-[#4B87F8]/10 flex items-center justify-between transition-all">
                              <div className="flex items-center gap-4 min-w-0">
                                <span className="text-[9px] font-black text-[#4B87F8]/20">{i + 1 < 10 ? `0${i + 1}` : i + 1}</span>
                                <span className="text-xs font-black uppercase italic text-[#1D1616]/70 truncate tracking-tight">{lecture.lectureTitle}</span>
                              </div>
                              <div className="flex items-center gap-4 shrink-0">
                                {lecture.isPreviewFree && (
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setPlayerData({ videoId: lecture.lectureUrl.split('/').pop() });
                                      window.scrollTo({ top: 0, behavior: 'smooth' });
                                    }}
                                    className="px-3 py-1 bg-[#FFD700] text-[#1D1616] text-[8px] font-black uppercase rounded shadow-sm border border-white"
                                  >
                                    Preview
                                  </button>
                                )}
                                <span className="text-[9px] font-black italic opacity-20 uppercase">{humanizeDuration(lecture.lectureDuration * 60 * 1000, { units: ['m'], round: true })}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </section>

          {/* Instructor Showcase */}
          <section className="bg-white rounded-3xl p-10 border-4 border-[#4B87F8]/10 shadow-[20px_20px_0_0_#4B87F805] relative overflow-hidden group hover:border-[#4B87F8] transition-all duration-700">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#4B87F8]/5 blur-[100px] -z-0"></div>
            <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
              <div className="w-24 h-24 md:w-32 md:h-32 rounded-2xl border-4 border-[#B0E0E6]/30 overflow-hidden shadow-xl shrink-0">
                <img src={courseData.educator.imageUrl || assets.profile_icon} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000" />
              </div>
              <div className="space-y-4 text-center md:text-left">
                <div className="space-y-1">
                  <span className="text-[9px] font-black uppercase tracking-[0.3em] text-[#4B87F8] italic">Senior Instructor</span>
                  <h2 className="text-2xl md:text-3xl font-black italic uppercase text-[#1D1616] tracking-tighter">
                    {typeof courseData.educator === 'string' ? "Hecademy Specialist" : (courseData.educator?.name || "Hecademy Specialist")}
                  </h2>
                </div>
                <p className="text-[11px] font-bold text-[#1D1616]/40 uppercase tracking-widest leading-relaxed italic">Industry veteran specializing in scalable architectural protocols and strategic skill mastery systems.</p>
                <Link to={`/educator/${courseData.educator?._id || courseData.educator}`} className="inline-flex items-center gap-3 px-6 py-2 bg-[#1D1616] text-white text-[9px] font-black uppercase rounded-xl hover:bg-[#4B87F8] transition-all shadow-lg active:scale-95">
                  Explore Profile <ChevronRight size={14} />
                </Link>
              </div>
            </div>
          </section>
        </div>

        {/* Right Column (Sticky) */}
        <div className="lg:col-span-5 relative">
          <div className="sticky top-20 space-y-8">

            <div className="bg-white rounded-3xl border-2 border-[#4B87F8]/10 shadow-[8px_8px_0_0_#4B87F8]/5 p-8 space-y-8">
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                  <span className="text-[9px] font-black uppercase tracking-[0.2em] text-[#4B87F8] italic opacity-40">Entry Program Open</span>
                </div>

                <div className="flex items-baseline gap-3">
                  <span className="text-5xl font-black italic text-[#1D1616] tracking-tighter">
                    {currency}{(courseData.coursePrice - courseData.discount * courseData.coursePrice / 100).toFixed(0)}
                  </span>
                  <div className="flex flex-col">
                    <span className="text-base font-black text-[#4B87F8]/20 line-through leading-none">{currency}{courseData.coursePrice}</span>
                    <span className="text-[9px] font-black text-[#4B87F8] uppercase tracking-widest mt-1 italic">Save {courseData.discount}%</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                {!isEducator && (
                  <button
                    onClick={enrollCourse}
                    className={`w-full py-5 rounded-2xl font-black uppercase tracking-[0.3em] text-[12px] transition-all duration-300 flex items-center justify-center gap-4 border-2
                      ${isAlreadyEnrolled
                        ? 'bg-[#B0E0E6]/10 text-[#4B87F8] border-[#4B87F8]/10 hover:bg-[#4B87F8] hover:text-white'
                        : 'bg-[#1D1616] text-white border-white hover:bg-[#4B87F8] shadow-lg active:scale-95'
                      }
                    `}
                  >
                    {isAlreadyEnrolled ? (
                      <><Monitor size={18} /> Open Course</>
                    ) : (
                      <><Zap size={18} className="fill-[#FFD700] text-[#FFD700]" /> Join Now</>
                    )}
                  </button>
                )}

                <button
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(window.location.href);
                      toast.success("Link copied!");
                    } catch (err) { }
                  }}
                  className="w-full py-4 bg-white border border-[#4B87F8]/10 rounded-2xl text-[9px] font-black uppercase text-[#4B87F8]/50 hover:text-[#4B87F8] transition-all flex items-center justify-center gap-3"
                >
                  <Share2 size={14} /> Shared Access
                </button>
              </div>

              <div className="pt-6 border-t border-[#4B87F8]/5">
                <div className="grid grid-cols-1 gap-3">
                  {[
                    { icon: <Award className="w-4 h-4" />, label: "Certificate Included" },
                    { icon: <CheckCircle className="w-4 h-4" />, label: "Full Lifetime Access" },
                    { icon: <Layers className="w-4 h-4" />, label: "Download Sources" }
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-4 group/benefit">
                      <div className="w-8 h-8 rounded-lg bg-[#4B87F8]/5 text-[#4B87F8] flex items-center justify-center group-hover/benefit:bg-[#4B87F8] group-hover/benefit:text-white transition-all">
                        {item.icon}
                      </div>
                      <span className="text-[9px] font-black uppercase text-[#1D1616]/40 group-hover/benefit:text-[#1D1616] transition-colors">{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Minor Review Box */}
            {courseData.courseRatings.length > 0 && (
              <div className="p-6 bg-[#4B87F8] border border-[#FFD700]/10 rounded-2xl space-y-4">
                <span className="text-[8px] font-black uppercase tracking-widest text-[#FFFFFF] italic">Recent Review</span>
                <p className="text-[11px] font-bold text-[#1D1616]/60 leading-relaxed uppercase italic">"{courseData.courseRatings[0].feedback}"</p>
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, s) => (
                    <Star key={s} size={8} className={s < courseData.courseRatings[0].rating ? "text-[#FFD700] fill-[#FFD700]" : "text-[#1D1616]/10"} />
                  ))}
                </div>
              </div>
            )}

          </div>
        </div>
      </main>

      <Footer />

      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(75, 135, 248, 0.1); border-radius: 99px; }
      `}</style>
    </div>
  );
};

export default CourseDetails;
