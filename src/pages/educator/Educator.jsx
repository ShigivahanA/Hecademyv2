import React, { useContext, useEffect } from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import SideBar from '../../components/educator/SideBar'
import Navbar from '../../components/educator/Navbar'
import Footer from '../../components/educator/Footer'
import { AppContext } from '../../context/AppContext'

const Educator = () => {
    const { isEducator, loadingUser } = useContext(AppContext)
    const navigate = useNavigate()

    useEffect(() => {
        if (!loadingUser && !isEducator) {
            navigate('/')
        }
    }, [isEducator, loadingUser, navigate])

    if (loadingUser) return null;
    if (!isEducator) return null;
    return (
        <div className="min-h-screen bg-[#FFFFFF] text-[#4B87F8] relative flex flex-col font-sans selection:bg-[#4B87F8]/10 selection:text-[#4B87F8] overflow-x-hidden">
            <Navbar />

            <div className='flex flex-1 relative overflow-hidden'>
                {/* Main Navigation Menu */}
                <SideBar />

                {/* Primary Workspace */}
                <main className='flex-1 relative overflow-y-auto overflow-x-hidden custom-scrollbar bg-white/40 backdrop-blur-md border-l-[3px] border-[#4B87F8]/10'>
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#4B87F808,transparent)] pointer-events-none"></div>
                    <div className="relative z-10 w-full min-h-full overflow-x-hidden">
                        <Outlet />
                    </div>
                </main>
            </div>

            <Footer />

            <style>{`
                .custom-scrollbar::-webkit-scrollbar { width: 6px; height: 6px; }
                .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
                .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(75, 135, 248, 0.1); border-radius: 99px; }
                .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(75, 135, 248, 0.2); }
                
                .table-container {
                    width: 100%;
                    overflow-x: auto;
                    -webkit-overflow-scrolling: touch;
                }
                .table-container::-webkit-scrollbar { height: 4px; }
                
                @media (max-width: 768px) {
                    .industrial-table {
                        min-width: 700px;
                    }
                }

                .break-words-industrial {
                    word-wrap: break-word;
                    overflow-wrap: anywhere;
                    word-break: break-word;
                }
                .industrial-title {
                    overflow-wrap: anywhere;
                    word-break: break-word;
                    line-height: 1.1;
                }
            `}</style>
        </div>
    )
}

export default Educator