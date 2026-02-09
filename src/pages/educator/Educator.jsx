import React from 'react'
import { Outlet } from 'react-router-dom'
import SideBar from '../../components/educator/SideBar'
import Navbar from '../../components/educator/Navbar'
import Footer from '../../components/educator/Footer'

const Educator = () => {
    return (
        <div className="min-h-screen bg-[#F5F5F7] text-[#1D1616] relative flex flex-col font-sans selection:bg-[#D84040]/10 selection:text-[#D84040] overflow-x-hidden">
            <Navbar />

            <div className='flex flex-1 relative overflow-hidden'>
                {/* Side Navigation Module */}
                <SideBar />

                {/* Main Command Console */}
                <main className='flex-1 relative overflow-y-auto overflow-x-hidden custom-scrollbar bg-white/40 backdrop-blur-sm border-l border-black/5'>
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#D8404005,transparent)] pointer-events-none"></div>
                    <div className="relative z-10 w-full min-h-full overflow-x-hidden">
                        <Outlet />
                    </div>
                </main>
            </div>

            <Footer />

            <style>{`
                .custom-scrollbar::-webkit-scrollbar { width: 6px; height: 6px; }
                .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
                .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(0,0,0,0.05); border-radius: 99px; }
                .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(216,64,64,0.1); }
                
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

                /* Text wrapping fixes */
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