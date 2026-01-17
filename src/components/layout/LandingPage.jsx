import React from 'react';
import { Layout, ArrowRight, CheckCircle2 } from 'lucide-react';

const LandingPage = ({ onOpenDashboard }) => {
    return (
        <div className="h-screen w-full bg-slate-50 flex flex-col overflow-hidden font-sans selection:bg-rose-100">
            {/* Professional Header */}
            <nav className="w-full max-w-7xl mx-auto px-8 py-8 flex items-center justify-between z-20">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center shadow-xl shadow-slate-200">
                        <Layout className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-xl font-bold tracking-tight text-slate-900">Acorn Globus</span>
                </div>

                <div className="hidden md:flex items-center gap-10">
                    {['Landing', 'Enterprise', 'Support'].map((item) => (
                        <button
                            key={item}
                            onClick={item === 'Enterprise' ? onOpenDashboard : undefined}
                            className={`text-[12px] font-bold uppercase tracking-[0.15em] transition-all
                                ${item === 'Landing' ? 'text-slate-900' : 'text-slate-400 hover:text-slate-600'}`}
                        >
                            {item}
                        </button>
                    ))}
                </div>
            </nav>

            {/* Centered Hero Content */}
            <main className="flex-1 flex flex-col items-center justify-center px-6 relative">
                <div className="w-full max-w-4xl text-center space-y-12">
                    {/* Status Badge */}
                    <div className="flex justify-center">
                        <div className="inline-flex items-center gap-2.5 px-4 py-2 bg-white border border-slate-100 rounded-full shadow-sm">
                            <CheckCircle2 className="w-4 h-4 text-rose-500" />
                            <span className="text-[11px] font-bold uppercase tracking-widest text-slate-500">Official Submission</span>
                        </div>
                    </div>

                    {/* Headline Group */}
                    <div className="space-y-6">
                        <h2 className="text-[13px] font-bold text-rose-500 tracking-[0.4em] uppercase">Assignment Portfolio</h2>
                        <h1 className="text-6xl md:text-8xl font-black text-slate-900 tracking-tight leading-none">
                            Nikhil Mamilla
                        </h1>
                        <p className="text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed font-medium">
                            A refined data management solution built for modern enterprises.
                            Clean, efficient, and performance-focused.
                        </p>
                    </div>

                    {/* Primary Action */}
                    <div className="flex justify-center pt-4">
                        <button
                            onClick={onOpenDashboard}
                            className="group flex items-center gap-4 px-10 py-5 bg-slate-900 text-white rounded-2xl font-bold text-lg hover:bg-black hover:shadow-2xl hover:shadow-slate-300 hover:-translate-y-0.5 active:translate-y-0 transition-all"
                        >
                            Launch Dashboard
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
                        </button>
                    </div>
                </div>
            </main>

            {/* Structural Footer */}
            <footer className="w-full border-t border-slate-100 bg-white">
                <div className="max-w-7xl mx-auto px-12 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="flex flex-col md:flex-row items-center gap-6">
                        <span className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.2em]">© 2026 Acorn Globus</span>
                        <div className="flex items-center gap-2.5 px-4 py-1.5 bg-slate-50 rounded-lg">
                            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Live Assignment Ready</span>
                        </div>
                    </div>

                    <div className="text-[11px] font-bold text-slate-900 uppercase tracking-[0.2em] border-b-2 border-rose-500 pb-0.5">
                        PROUDLY DESIGNED BY NIKHIL MAMILLA
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;
