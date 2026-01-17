import { ChevronDown, Dribbble } from 'lucide-react';

const PlatformValueSection = () => {
    // Exact bar heights scaled to the 14,500 top-line reference
    const barsData = [
        // Sep
        { height: '48%', isHatched: true, label: '$6,901', avatar: '11', month: 'Sep', showMonth: false, hasRing: false },
        { height: '38%', isHatched: false, label: '', avatar: '12', month: 'Sep', showMonth: true, hasRing: true },
        { height: '18%', isHatched: false, label: '', avatar: '13', month: 'Sep', showMonth: false, hasRing: false },
        // Oct
        { height: '77%', isHatched: true, label: '$11,035', avatar: '21', month: 'Oct', showMonth: false, hasRing: false },
        { height: '62%', isHatched: false, label: '', avatar: '22', month: 'Oct', showMonth: true, hasRing: true },
        { height: '42%', isHatched: false, label: '', avatar: '23', month: 'Oct', showMonth: false, hasRing: false },
        // Nov
        { height: '65%', isHatched: true, label: '$9,288', avatar: '31', month: 'Nov', showMonth: false, hasRing: false },
        { height: '45%', isHatched: false, label: '', avatar: '32', month: 'Nov', showMonth: true, hasRing: true },
        { height: '58%', isHatched: false, label: '', avatar: '33', month: 'Nov', showMonth: false, hasRing: false },
    ];

    return (
        <div className="bg-[#f3f4f6] rounded-[32px] shadow-sm border border-gray-200/50 w-full relative h-[250px] flex flex-col overflow-hidden shrink-0">
            {/* Header Area - Compact */}
            <div className="h-[60px] flex items-center justify-between px-5 pt-1 shrink-0">
                <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-full flex items-center justify-center bg-white text-[#e84c6b] shadow-sm">
                        <Dribbble className="w-5 h-5" />
                    </div>
                    <div>
                        <div className="text-[10px] font-bold text-gray-400 leading-none mb-0.5">Platform value</div>
                        <div className="text-[14px] font-black text-gray-900 flex items-center gap-0.5 cursor-pointer">
                            Dribbble <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
                        </div>
                    </div>
                </div>
                {/* Tabs Area - Pills Style */}
                <div className="flex items-center gap-1.5">
                    <button className="px-4 py-1.5 bg-[#111827] text-white rounded-full text-[10px] font-bold shadow-md">Revenue</button>
                    <button className="px-4 py-1.5 bg-white text-gray-400 rounded-full text-[10px] font-bold shadow-sm hover:text-gray-900 transition-colors">Leads</button>
                    <button className="px-4 py-1.5 bg-white text-gray-400 rounded-full text-[10px] font-bold shadow-sm hover:text-gray-900 transition-colors">W/L</button>
                </div>
            </div>

            {/* Bottom Content Area */}
            <div className="flex-1 flex min-h-0">
                {/* Left: Red Block - Integrated and Compact */}
                <div className="w-[155px] bg-[#e84c6b] rounded-tr-[32px] flex relative overflow-hidden shrink-0 h-full">
                    {/* Vertical Strip */}
                    <div className="w-8 h-full flex items-center justify-center border-r border-white/10 shrink-0">
                        <span className="text-[10px] font-bold text-white/40 -rotate-90 whitespace-nowrap tracking-[0.2em] uppercase transform">Average monthly</span>
                    </div>
                    {/* Metrics */}
                    <div className="flex-1 flex flex-col justify-center py-4 px-4 relative z-10">
                        <div className="mb-4">
                            <div className="text-[11px] font-bold text-white/70 mb-0.5">Revenue</div>
                            <div className="text-[22px] font-black tracking-tight leading-none text-white">$18,552</div>
                        </div>
                        <div className="space-y-4">
                            <div>
                                <div className="text-[11px] font-bold text-white/70 mb-0.5">Leads</div>
                                <div className="text-[14px] font-black flex items-baseline gap-1.5 leading-none text-white">
                                    373 <span className="text-[10px] text-white/40 font-medium tracking-tighter">97/276</span>
                                </div>
                            </div>
                            <div>
                                <div className="text-[11px] font-bold text-white/70 mb-0.5">Win/lose</div>
                                <div className="text-[14px] font-black flex items-baseline gap-1.5 leading-none text-white">
                                    16% <span className="text-[10px] text-white/40 font-medium tracking-tighter">51/318</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right: Chart Area */}
                <div className="flex-1 relative h-full pt-4 pb-10 pr-14 pl-6 overflow-visible">
                    {/* Background Grid Lines */}
                    <div className="absolute left-6 right-14 top-8 bottom-12 flex flex-col justify-between pointer-events-none z-0 border-r border-gray-200/30">
                        {[0, 1, 2, 3].map((i) => (
                            <div key={i} className="w-full h-[1px] border-t border-gray-200/60"></div>
                        ))}
                    </div>

                    {/* Right Axis Labels - Crisply inside */}
                    <div className="absolute right-0 top-8 bottom-12 flex flex-col justify-between text-[10px] font-black text-gray-300 text-right w-14 z-0">
                        <span className="translate-y-[-50%] pr-1">$14,500</span>
                        <span className="translate-y-[-50%] pr-1">$11,000</span>
                        <span className="translate-y-[-50%] pr-1">$7,500</span>
                        <span className="translate-y-[-50%] pr-1">$4,000</span>
                    </div>

                    {/* Bars Container */}
                    <div className="h-full flex items-end justify-between relative z-10 w-full px-1">
                        {barsData.map((bar, idx) => (
                            <div key={idx} className="flex flex-col items-center justify-end h-full relative group">
                                {bar.label && (
                                    <div
                                        className="absolute bg-[#e84c6b] text-white text-[9px] font-black px-1.5 py-0.5 rounded-[4px] shadow-sm z-20 whitespace-nowrap"
                                        style={{ bottom: `calc(${bar.height} + 10px)`, left: '50%', transform: 'translateX(-50%)' }}
                                    >
                                        {bar.label}
                                    </div>
                                )}
                                <div
                                    className="w-[14px] rounded-[4px] shadow-sm transition-all"
                                    style={{
                                        height: bar.height,
                                        backgroundColor: bar.isHatched ? 'transparent' : '#dadae2',
                                        backgroundImage: bar.isHatched
                                            ? 'repeating-linear-gradient(45deg, #d1d5db, #d1d5db 2.5px, #f3f4f6 2.5px, #f3f4f6 6px)'
                                            : 'none'
                                    }}
                                ></div>
                                {/* Avatars */}
                                <div className="mt-2.5 relative shrink-0">
                                    <div className={`w-3.5 h-3.5 rounded-full border border-white overflow-hidden shadow-xs ${bar.hasRing ? 'ring-2 ring-blue-400 ring-offset-1 bg-white' : ''}`}>
                                        <img src={`https://i.pravatar.cc/100?img=${bar.avatar}`} className="w-full h-full object-cover grayscale-[0.2]" />
                                    </div>
                                    {/* Month Label */}
                                    {bar.showMonth && (
                                        <span className="absolute top-5 left-1/2 -translate-x-1/2 text-[9px] font-black text-gray-400 uppercase tracking-tighter">
                                            {bar.month}
                                        </span>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PlatformValueSection;
