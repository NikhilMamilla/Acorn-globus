import { useState } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';

const DashboardLayout = ({ children }) => {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        /* Outer Background - Soft Gradient */
        <div className="min-h-screen w-full bg-[#f3f2f0] flex items-center justify-center p-4 lg:p-10 bg-gradient-to-br from-[#f3f2f0] via-[#fdf2f4] to-[#f3f2f0]">

            {/* Framed Dashboard Container */}
            <div className="w-full max-w-[1440px] h-[calc(100vh-5rem)] bg-white rounded-[40px] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.08)] flex flex-col overflow-hidden border border-white/50 relative">

                {/* Global Header */}
                <Header onMenuClick={() => setSidebarOpen(true)} />

                <div className="flex-1 flex overflow-hidden">
                    {/* Sidebar - Desktop (No Border) */}
                    <div className="hidden lg:block flex-shrink-0 h-full">
                        <Sidebar />
                    </div>

                    {/* Sidebar - Mobile Overlay */}
                    {sidebarOpen && (
                        <div className="fixed inset-0 z-50 lg:hidden px-4 py-4">
                            <div
                                className="absolute inset-0 bg-black/20 backdrop-blur-sm"
                                onClick={() => setSidebarOpen(false)}
                            />
                            <div className="relative h-full w-[280px] bg-white rounded-[32px] overflow-hidden shadow-2xl animate-fade-in">
                                <Sidebar />
                            </div>
                        </div>
                    )}

                    {/* Dashboard Main Area - The background here is #f3f2f0, the child is white */}
                    <div className="flex-1 overflow-hidden bg-[#f3f2f0]">
                        {/* Content Area with Internal Card Padding */}
                        <div className="h-full px-5 pb-10 lg:pb-12">
                            <main className="h-full bg-white rounded-[32px] overflow-y-auto px-7 pt-5 pb-8 shadow-[0_4px_24px_-10px_rgba(0,0,0,0.05)] scrollbar-hide">
                                {children}
                            </main>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DashboardLayout;
