import {
    ChevronDown, Plus, ChevronUp, Folder
} from 'lucide-react';
import {
    TbTopologyStar3, TbLayoutDashboard, TbFileDescription,
    TbNetwork, TbPencil, TbMessageCircle, TbSettings
} from 'react-icons/tb';
import { useState } from 'react';

const Sidebar = () => {
    const [expandedSections, setExpandedSections] = useState({
        dashboard: true,
        sharedWithMe: true,
        reports: true,
        shareWithMe: true,
        myReports: true,
    });

    const toggleSection = (section) => {
        setExpandedSections(prev => ({
            ...prev,
            [section]: !prev[section]
        }));
    };

    return (
        <aside className="w-[260px] h-full bg-[#f3f2f0] flex overflow-hidden select-none font-sans">
            {/* Left Rail - Individual Icon Circles */}
            <div className="w-[72px] flex flex-col items-center py-5 gap-3">

                {/* Individual Icon Circles */}
                <button className="w-10 h-10 bg-white rounded-full shadow-sm flex items-center justify-center text-[#64748b] hover:bg-white/80 transition-colors border border-[#e7e5e1]/50">
                    <TbTopologyStar3 size={20} className="opacity-80" />
                </button>

                <button className="w-10 h-10 bg-[#e84c6b] rounded-full flex items-center justify-center text-white shadow-lg shadow-[#e84c6b]/30">
                    <TbLayoutDashboard size={21} />
                </button>

                <button className="w-10 h-10 bg-white rounded-full shadow-sm flex items-center justify-center text-[#64748b] hover:bg-white/80 transition-colors border border-[#e7e5e1]/50">
                    <TbFileDescription size={19} className="opacity-80" />
                </button>

                <button className="w-10 h-10 bg-white rounded-full shadow-sm flex items-center justify-center text-[#64748b] hover:bg-white/80 transition-colors border border-[#e7e5e1]/50">
                    <TbNetwork size={19} className="opacity-80" />
                </button>

                <button className="w-10 h-10 bg-white rounded-full shadow-sm flex items-center justify-center text-[#64748b] hover:bg-white/80 transition-colors border border-[#e7e5e1]/50">
                    <TbPencil size={19} className="opacity-80" />
                </button>

                {/* Bottom Rail Icons - Help and Settings */}
                <div className="mt-auto flex flex-col items-center gap-4 pb-6">
                    <div className="relative w-10 h-10 bg-white rounded-full shadow-sm flex items-center justify-center cursor-pointer border border-[#e7e5e1]/50 hover:bg-white/80 transition-colors">
                        <TbMessageCircle size={20} className="text-[#64748b]" />
                        <div className="absolute top-[6px] right-[6px] w-[9px] h-[9px] bg-[#e84c6b] rounded-full border-2 border-white"></div>
                    </div>
                    <div className="w-10 h-10 bg-white rounded-full shadow-sm flex items-center justify-center cursor-pointer border border-[#e7e5e1]/50 hover:bg-white/80 transition-colors">
                        <TbSettings size={20} className="text-[#64748b]" />
                    </div>
                </div>
            </div>

            {/* Tree Navigation Area - Shifted UP even more */}
            <div className="flex-1 flex flex-col pt-0">

                {/* Main Menu List */}
                <div className="px-3">
                    <div className="space-y-[0.5px] text-[#1e293b]">
                        <div className="flex items-center gap-2.5 px-2 py-[2px] rounded-md text-[#94a3b8] hover:bg-white/50 cursor-pointer transition-colors group">
                            <svg className="w-[13px] h-[13px] opacity-70 group-hover:opacity-100" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12,2 15,8.5 22,9.3 17,14 18.2,21 12,17.8 5.8,21 7,14 2,9.3 9,8.5" /></svg>
                            <span className="text-[11.5px] font-bold">Starred</span>
                        </div>
                        <div className="flex items-center gap-2.5 px-2 py-[2px] rounded-md text-[#94a3b8] hover:bg-white/50 cursor-pointer transition-colors group">
                            <svg className="w-[13px] h-[13px] opacity-70 group-hover:opacity-100" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>
                            <span className="text-[11.5px] font-bold">Recent</span>
                        </div>
                        <div className="flex items-center gap-2.5 px-2 py-[2px] rounded-md hover:bg-white/50 cursor-pointer transition-colors group">
                            <span className="text-[12px] font-extrabold tracking-tight">Sales list</span>
                        </div>
                        <div className="flex items-center gap-2.5 px-2 py-[2px] rounded-md hover:bg-white/50 cursor-pointer transition-colors group">
                            <span className="text-[12px] font-extrabold tracking-tight">Goals</span>
                        </div>

                        {/* Dashboard Row */}
                        <div className="relative">
                            <div className="flex items-center justify-between px-2 py-[2px] rounded-md hover:bg-white/50 cursor-pointer group" onClick={() => toggleSection('dashboard')}>
                                <span className="text-[12px] font-extrabold tracking-tight">Dashboard</span>
                                <div className="w-5 h-5 bg-white rounded-full flex items-center justify-center shadow-sm border border-[#e7e5e1]/50 group-hover:border-gray-300">
                                    <Plus className="w-2.5 h-2.5 text-[#94a3b8] group-hover:text-[#1e293b]" />
                                </div>
                            </div>

                            {expandedSections.dashboard && (
                                <div className="ml-[10px] relative">
                                    {/* Darker Guidelines */}
                                    <div className="absolute left-0 top-0 bottom-[10px] w-[1px] bg-[#cbd5e1]"></div>
                                    <div className="relative pl-5 py-[2px] flex items-center gap-2 group cursor-pointer">
                                        <div className="absolute left-0 top-1/2 -translate-y-px w-[8px] h-[1px] bg-[#cbd5e1]"></div>
                                        <span className="text-[11.5px] font-bold text-[#334155]">Codename</span>
                                    </div>
                                    <div className="relative">
                                        <div className="absolute left-0 top-1/2 -translate-y-[1px] w-[8px] h-[1px] bg-[#cbd5e1]"></div>
                                        <div className="pl-5 py-[2px] flex items-center justify-between group cursor-pointer" onClick={(e) => { e.stopPropagation(); toggleSection('sharedWithMe'); }}>
                                            <span className="text-[11.5px] font-bold text-[#334155]">Shared with me</span>
                                            {expandedSections.sharedWithMe ? <ChevronUp className="w-3 h-3 text-[#94a3b8]" /> : <ChevronDown className="w-3 h-3 text-[#94a3b8]" />}
                                        </div>
                                        {expandedSections.sharedWithMe && (
                                            <div className="ml-5 relative">
                                                <div className="absolute left-0 top-0 bottom-[10px] w-[1px] bg-[#cbd5e1]"></div>
                                                {['Cargo2go', 'Cloud3r', 'Idioma', 'Syllables', 'x-0b'].map((name, i) => (
                                                    <div key={i} className="relative pl-5 py-[2px] flex items-center justify-between group cursor-pointer">
                                                        <div className="absolute left-0 top-1/2 -translate-y-px w-[8px] h-[1px] bg-[#cbd5e1]"></div>
                                                        <span className="text-[11px] font-bold text-[#475569] group-hover:text-[#1e293b]">{name}</span>
                                                        {name === 'Cloud3r' && (
                                                            <div className="bg-[#f06482] text-white text-[8px] font-bold px-[4px] py-[1px] rounded-[2px] shadow-sm transform translate-x-[2px] tracking-tight">2</div>
                                                        )}
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Reports Row */}
                        <div className="relative mt-1">
                            <div className="flex items-center justify-between px-2 py-[2px] rounded-md hover:bg-white/50 cursor-pointer group" onClick={() => toggleSection('reports')}>
                                <span className="text-[12px] font-extrabold tracking-tight">Reports</span>
                                <div className="w-5 h-5 bg-white rounded-full flex items-center justify-center shadow-sm border border-[#e7e5e1]/50 group-hover:border-gray-300">
                                    <Plus className="w-2.5 h-2.5 text-[#94a3b8] group-hover:text-[#1e293b]" />
                                </div>
                            </div>

                            {expandedSections.reports && (
                                <div className="ml-[10px] relative">
                                    <div className="absolute left-0 top-0 bottom-[10px] w-[1px] bg-[#cbd5e1]"></div>
                                    <div className="relative">
                                        <div className="absolute left-0 top-1/2 -translate-y-[1px] w-[8px] h-[1px] bg-[#cbd5e1]"></div>
                                        <div className="pl-5 py-[2px] flex items-center justify-between group cursor-pointer" onClick={(e) => { e.stopPropagation(); toggleSection('shareWithMe'); }}>
                                            <span className="text-[11.5px] font-bold text-[#334155]">Share with me</span>
                                            {expandedSections.shareWithMe ? <ChevronUp className="w-3 h-3 text-[#94a3b8]" /> : <ChevronDown className="w-3 h-3 text-[#94a3b8]" />}
                                        </div>
                                        {expandedSections.shareWithMe && (
                                            <div className="ml-5 relative">
                                                <div className="absolute left-0 top-0 bottom-[10px] w-[1px] bg-[#cbd5e1]"></div>
                                                <div className="relative pl-5 py-[2px] flex items-center group cursor-pointer transition-colors">
                                                    <div className="absolute left-0 top-1/2 -translate-y-px w-[8px] h-[1px] bg-[#cbd5e1]"></div>
                                                    <span className="text-[11px] font-bold text-[#475569] hover:text-[#1e293b]">Deals by user</span>
                                                </div>
                                                <div className="relative pl-5 py-[2px] flex items-center group cursor-pointer transition-colors">
                                                    <div className="absolute left-0 top-1/2 -translate-y-px w-[8px] h-[1px] bg-[#cbd5e1]"></div>
                                                    <span className="text-[11px] font-bold text-[#475569] hover:text-[#1e293b]">Deal duration</span>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                    <div className="relative">
                                        <div className="absolute left-0 top-1/2 -translate-y-[1px] w-[8px] h-[1px] bg-[#cbd5e1]"></div>
                                        <div className="pl-5 py-[2px] flex items-center justify-between group cursor-pointer" onClick={(e) => { e.stopPropagation(); toggleSection('myReports'); }}>
                                            <span className="text-[11.5px] font-bold text-[#334155]">My reports</span>
                                            {expandedSections.myReports ? <ChevronUp className="w-3 h-3 text-[#94a3b8]" /> : <ChevronDown className="w-3 h-3 text-[#94a3b8]" />}
                                        </div>
                                        {expandedSections.myReports && (
                                            <div className="ml-5 relative text-[#475569]">
                                                <div className="absolute left-0 top-0 bottom-[10px] w-[1px] bg-[#cbd5e1]"></div>
                                                {[
                                                    { label: 'Emails received' },
                                                    { label: 'Deal duration' },
                                                    { label: 'New report', highlight: true },
                                                    { label: 'Analytics', badge: '7' }
                                                ].map((item, idx) => (
                                                    <div key={idx} className="relative pl-5 py-[2px] flex items-center justify-between group cursor-pointer">
                                                        <div className="absolute left-0 top-1/2 -translate-y-px w-[8px] h-[1px] bg-[#cbd5e1]"></div>
                                                        <span className={`text-[11px] font-bold transition-colors ${item.highlight ? 'text-[#e84c6b]' : 'group-hover:text-[#1e293b]'}`}>{item.label}</span>
                                                        {item.badge && (
                                                            <div className="bg-[#f06482] text-white text-[8px] font-bold px-[4px] py-[1px] rounded-[2px] shadow-sm transform translate-x-[2px] tracking-tight">7</div>
                                                        )}
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Manage Folders - Sentence case */}
                        <div className="flex items-center gap-2.5 px-2 py-2 mt-2 rounded-md text-[#94a3b8] hover:bg-white/50 cursor-pointer transition-colors group">
                            <Folder className="w-[13px] h-[13px] text-[#94a3b8] stroke-[2]" />
                            <span className="text-[11.5px] font-bold tracking-tight">Manage folders</span>
                        </div>
                    </div>
                </div>

                {/* Empty bottom spacer */}
                <div className="flex-1"></div>
            </div>
        </aside>
    );
};

export default Sidebar;
