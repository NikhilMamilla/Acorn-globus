import { useState } from 'react';
import { Search, ChevronDown, Bell, Plus, MoreHorizontal, ArrowUpRight, BarChart3, Filter, ListFilter, Dribbble, Instagram, Globe, ShoppingBag, SlidersHorizontal, Download, Share2, Star, TrendingUp } from 'lucide-react';
import PlatformValueSection from './PlatformValueSection';
import SalesManagementSection from './SalesManagementSection';

const MainDashboard = () => {
    const [isTimeframeOn, setIsTimeframeOn] = useState(true);

    return (
        <div className="flex flex-col h-full space-y-3.5 select-none animate-fade-in pr-0.5">
            {/* Row 1: COMPACT Header Strip (Chips Row) */}
            <div className="flex items-center justify-between h-[36px] mt-1">
                <div className="flex items-center gap-2">
                    {/* Add Button */}
                    <button className="w-7 h-7 rounded-full bg-white border border-gray-200/50 flex items-center justify-center text-gray-400 hover:bg-gray-50 shadow-xs transition-all active:scale-95">
                        <Plus className="w-4 h-4" />
                    </button>

                    {/* User Chips + C Chip */}
                    <div className="flex items-center gap-1.5">
                        <UserPill name="Armin A." avatar="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=100&auto=format&fit=crop" />
                        <UserPill name="Eren Y." avatar="https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=100&auto=format&fit=crop" />
                        <UserPill name="Mikasa A." avatar="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop" active />

                        {/* circular C chip */}
                        <div className="w-7 h-7 rounded-full bg-[#111827] flex items-center justify-center text-white text-[9px] font-black cursor-pointer hover:scale-105 transition-transform shadow-xs ml-0.5">
                            C
                        </div>
                    </div>
                </div>

                {/* Right Action Icons */}
                <div className="flex items-center gap-2">
                    <ActionButton icon={<SlidersHorizontal className="w-4 h-4" />} />
                    <ActionButton icon={<Download className="w-4 h-4" />} />
                    <ActionButton icon={<Share2 className="w-4 h-4" />} />
                </div>
            </div>

            {/* Row 2: Title & Timeframe Row (Now separate from the Header Strip) */}
            <div className="flex items-center justify-between pt-5 pb-1">
                <h1 className="text-[34px] font-medium text-[#9ca3af] -tracking-tight leading-none">New report</h1>
                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2.5 cursor-pointer group" onClick={() => setIsTimeframeOn(!isTimeframeOn)}>
                        <div className={`w-8 h-4.5 rounded-full relative transition-all duration-200 ease-in-out ${isTimeframeOn ? 'bg-[#1f2937]' : 'bg-gray-200'}`}>
                            <div className={`absolute top-0.5 w-3.5 h-3.5 bg-white rounded-full shadow-sm transition-all duration-200 ease-in-out ${isTimeframeOn ? 'left-[16px]' : 'left-0.5'}`}></div>
                        </div>
                        <span className="text-[12px] font-semibold text-[#374151] group-hover:text-black whitespace-nowrap">Timeframe</span>
                    </div>
                    <button className="flex items-center gap-2 px-3.5 py-1.5 bg-[#f1f5f9] rounded-full text-[12px] font-bold text-[#374151] hover:bg-[#e2e8f0] transition-all ml-1 border border-transparent">
                        Sep 1 - Nov 30, 2023
                        <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
                    </button>
                </div>
            </div>

            {/* Row 3: Revenue & Metric Cards Row */}
            <div className="flex items-end gap-10 pb-1">
                {/* Left: Revenue Details */}
                <div className="flex-shrink-0">
                    <div className="text-[12px] font-bold text-[#111827] mb-0.5">Revenue</div>
                    <div className="flex items-baseline gap-0.5">
                        <span className="text-[37px] font-black text-[#111827] tracking-tight leading-none">$528,976</span>
                        <span className="text-[23px] font-light text-[#9ca3af] translate-y-[-1px]">.82</span>
                        <div className="flex items-center gap-1 ml-2 translate-y-[-5px]">
                            <span className="bg-[#e84c6b] text-white text-[9.5px] font-black px-1.5 py-0.5 rounded-full flex items-center gap-0.5 shadow-xs">
                                <TrendingUp className="w-2.5 h-2.5 stroke-[3]" />
                                7.9%
                            </span>
                            <span className="bg-[#e84c6b] text-white text-[9.5px] font-black px-2 py-0.5 rounded-full shadow-xs">
                                $27,335.09
                            </span>
                        </div>
                    </div>
                    <div className="text-[11px] font-bold text-[#94a3b8] flex items-center gap-1 cursor-pointer hover:text-gray-500 transition-colors mt-[-3px]">
                        vs prev. $501,641.73 Jun 1 - Aug 31, 2023 <ChevronDown className="w-3 h-3 opacity-40 translate-y-[0.5px]" />
                    </div>
                </div>

                {/* Right: Small Metric Cards - Grouped together with tight gap and backplate */}
                <div className="flex-1 flex gap-2 items-end pb-0.5 ml-auto justify-end">
                    {/* Primary Highlighted Group */}
                    <div className="flex gap-1.5 p-1 bg-gray-100/50 rounded-[14px]">
                        <MetricCard title="Top sales" value="72" sub="Mikasa" avatar="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop" />
                        <MetricCard title="Best deal" value="$42,300" sub="Rolf Inc." isDark hasStar />
                    </div>
                    <StatusCard title="Deals" value="256" trend="5" isDown />
                    <StatusCard title="Value" value="528k" trend="7.9" isRed />
                    <StatusCard title="Win rate" value="44%" trend="1.2" />
                </div>
            </div>

            {/* Row 4: One Continuous Rounded Strip Bar - Variable Width Chips on Track */}
            <div className="flex items-center bg-[#f3f4f6] rounded-full p-1 border border-[#e7e5e1]/40 shadow-xs h-[44px]">
                <div className="flex flex-1 items-center h-full gap-1 w-full mr-2">
                    <ProgressItem name="Armin A" avatar="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=100&auto=format&fit=crop" amount="$209,633" percent="39.63%" widthClass="flex-[40]" />
                    <ProgressItem name="Mikasa A" avatar="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop" amount="$156,841" percent="29.65%" widthClass="flex-[30]" />
                    <ProgressItem name="Eren Y" avatar="https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=100&auto=format&fit=crop" amount="$117,115" percent="22.14%" widthClass="flex-[22]" />
                    <ProgressItem name="C" amount="$45,386" percent="8.58%" isBlackC widthClass="flex-[8]" />
                </div>

                <div className="pr-1 flex items-center h-full">
                    <button className="px-5 h-[30px] bg-[#111827] text-white rounded-full text-[10.5px] font-bold hover:bg-black transition-all shadow-md active:scale-95 flex items-center justify-center">
                        Details
                    </button>
                </div>
            </div>

            {/* Bottom Grid: Referrers & Main Activity */}
            <div className="flex-1 min-h-0 flex gap-5 pb-6">
                {/* Left Column: Referrers & Charts (Wider for side-by-side) */}
                <div className="flex-1 flex flex-col gap-3.5 min-w-0">
                    <ReferrerSection />
                    <PlatformValueSection />
                </div>

                {/* Right Column: User Sales & Analytics */}
                <div className="flex-1 flex flex-col gap-3.5 min-w-0">
                    <SalesManagementSection />
                </div>
            </div>
        </div>
    );
};

/* Sub-components */

const ActionButton = ({ icon }) => (
    <button className="w-[30px] h-[30px] rounded-full bg-white border border-gray-200/40 flex items-center justify-center text-gray-400 hover:text-gray-900 transition-all active:scale-95 shadow-xs">
        {icon}
    </button>
);

const UserPill = ({ name, avatar, active }) => (
    <div className={`flex items-center gap-2 px-1.5 h-[28px] bg-white border border-gray-200/40 rounded-full shadow-xs hover:shadow transition-all cursor-pointer ${active ? 'ring-1 ring-[#e84c6b]/10' : ''}`}>
        <div className="w-[20px] h-[20px] rounded-full overflow-hidden border border-gray-50 flex-shrink-0">
            <img src={avatar} className="w-full h-full object-cover" />
        </div>
        <span className="text-[10px] font-bold text-gray-600 pr-1 truncate">{name}</span>
    </div>
);

const MetricCard = ({ title, value, sub, avatar, isDark, hasStar }) => (
    <div className="relative group cursor-pointer h-[68px]">
        {/* Layered Shadow Background - Peek effect */}
        <div className={`absolute -inset-y-[1.5px] inset-x-1.5 rounded-[12px] opacity-10 ${isDark ? 'bg-black' : 'bg-gray-200'}`}></div>

        <div className={`relative w-[132px] h-full p-2.5 rounded-[12px] border shadow-xs ${isDark ? 'bg-[#111827] border-[#111827]' : 'bg-white border-[#e7e5e1]/40'} flex flex-col justify-between transition-all hover:translate-y-[-1px] hover:shadow-sm`}>
            <div className="flex justify-between items-start">
                <div>
                    <div className={`text-[10px] font-bold mb-0.5 ${isDark ? 'text-gray-400' : 'text-[#9ca3af]'}`}>{title}</div>
                    <div className={`text-[16px] font-black leading-tight ${isDark ? 'text-white' : 'text-[#111827]'}`}>{value}</div>
                </div>
                {hasStar && <Star className="w-3.5 h-3.5 text-gray-500 mt-0.5" />}
            </div>
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                    {avatar && <div className="w-4 h-4 rounded-full overflow-hidden border border-gray-50"><img src={avatar} className="w-full h-full object-cover" /></div>}
                    <span className={`text-[10px] font-bold ${isDark ? 'text-gray-300' : 'text-[#4b5563]'}`}>{sub}</span>
                </div>
                <div className={`w-4.5 h-4.5 rounded-md flex items-center justify-center transition-colors ${isDark ? 'bg-white/10 group-hover:bg-white/20' : 'bg-[#f8fafc] group-hover:bg-gray-100'}`}>
                    <ChevronDown className={`w-2.5 h-2.5 -rotate-90 ${isDark ? 'text-white' : 'text-gray-400'}`} />
                </div>
            </div>
        </div>
    </div>
);

const StatusCard = ({ title, value, trend, isDown, isRed }) => (
    <div className={`flex-shrink-0 w-[68px] h-[68px] p-2 rounded-[12px] bg-white border shadow-xs flex flex-col items-center justify-between transition-all hover:translate-y-[-1px] hover:shadow-sm cursor-pointer group ${isRed ? 'border-[#e84c6b]/20' : 'border-[#e7e5e1]/40'}`}>
        <div className="text-[10px] font-bold text-[#9ca3af] group-hover:text-gray-500 truncate w-full text-center leading-none mt-0.5">{title}</div>
        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold shadow-xs transition-all ${isRed ? 'bg-[#e84c6b] text-white' : 'bg-gray-100/80 text-[#374151]'}`}>
            {value}
        </span>
        <div className={`text-[10px] font-black flex items-center gap-0.5 text-gray-800`}>
            {isDown ? <ChevronDown className="w-3 h-3 stroke-[3]" /> : <ChevronDown className="w-3 h-3 rotate-180 stroke-[2.5]" />}
            {isDown ? '' : '+'}{trend}%
        </div>
    </div>
);

const ProgressItem = ({ avatar, amount, percent, isBlackC, widthClass }) => (
    <div className={`${widthClass} h-full bg-white rounded-full flex items-center justify-between px-3 shadow-sm border border-gray-100/50 transition-all hover:shadow-md cursor-pointer group min-w-0`}>
        <div className="flex items-center gap-2.5 min-w-0">
            {isBlackC ? (
                <div className="w-6 h-6 shrink-0 rounded-full bg-[#111827] flex items-center justify-center text-white text-[9px] font-black shadow-xs">C</div>
            ) : (
                <div className="w-6 h-6 shrink-0 rounded-full overflow-hidden border border-gray-100 shadow-xs">
                    <img src={avatar} className="w-full h-full object-cover" />
                </div>
            )}
            <span className="text-[12px] font-bold text-[#111827] tracking-tight truncate leading-none">{amount}</span>
        </div>
        <span className="text-[10.5px] font-medium text-gray-400 group-hover:text-gray-600 transition-colors ml-2 shrink-0">{percent}</span>
    </div>
);

const ReferrerItem = ({ name, value, percent, icon: Icon, color, isRed }) => (
    <div className="bg-white rounded-[10px] px-2 py-1 flex items-center shadow-sm border border-gray-100/50 mb-1 last:mb-0 transition-all hover:translate-x-1 cursor-pointer group h-[34px] gap-2">
        <div className={`w-5 h-5 rounded-full flex shrink-0 items-center justify-center ${color} shadow-xs ml-0.5`}>
            <Icon className={`w-2.5 h-2.5 ${isRed ? 'text-[#e84c6b]' : ''} ${name === 'Google' ? 'text-blue-500' : ''} ${name === 'Behance' ? 'text-blue-600' : ''}`} />
        </div>
        <span className="text-[10px] font-bold text-gray-700 w-[55px] shrink-0 truncate">{name}</span>
        <span className="text-[10px] font-black text-[#111827] flex-1 text-right tabular-nums tracking-tight min-w-[45px]">{value}</span>
        <div className="flex shrink-0 w-[36px] justify-end">
            <div className="px-1.5 py-[0.5px] rounded-full bg-gray-200 text-[9px] font-bold text-black min-w-[28px] text-center border border-gray-300/50">{percent}</div>
        </div>
    </div>
);

const ChartBar = ({ height, type, isHatched }) => {
    let icon;
    if (type === 'behance') icon = <span className="text-[10.5px] font-black text-[#0057ff] tracking-tighter">Bē</span>;
    if (type === 'dribbble') icon = <Dribbble className="w-4 h-4 text-[#ea4c89]" />;
    if (type === 'google') icon = (
        <svg className="w-4 h-4" viewBox="0 0 24 24">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05" />
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
        </svg>
    );
    if (type === 'instagram') icon = <Instagram className="w-4 h-4 text-[#e4405f]" />;
    if (type === 'bag') icon = <ShoppingBag className="w-4 h-4 text-black" strokeWidth={2.5} />;

    return (
        <div className="flex-1 flex flex-col items-center justify-end h-full group cursor-pointer relative min-w-[34px]">
            <div
                className="w-full relative transition-all group-hover:opacity-90 shadow-sm rounded-full overflow-hidden"
                style={{
                    height: height,
                    backgroundColor: '#ffffff',
                }}
            >
                {isHatched && (
                    <div
                        className="absolute inset-0 opacity-[0.14]"
                        style={{
                            backgroundImage: 'repeating-linear-gradient(45deg, #000, #000 2px, transparent 2px, transparent 6px)'
                        }}
                    />
                )}
                <div className="absolute top-[10px] left-1/2 -translate-x-1/2 z-10 pointer-events-none">
                    {icon}
                </div>
            </div>
        </div>
    );
};

const ReferrerSection = () => (
    <div className="grid grid-cols-2 gap-3.5 h-[200px]">
        {/* Left: Referrer List */}
        <div className="bg-[#f3f4f6] rounded-[24px] p-3.5 flex flex-col h-full border border-gray-100/50 shadow-inner relative overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between mb-2">
                <div className="p-1.5 hover:bg-white/50 rounded-lg transition-colors cursor-pointer -ml-2 group">
                    <div className="w-4 h-3.5 flex flex-col justify-between py-[2px]">
                        <div className="w-full h-[1.5px] bg-gray-600 rounded-full group-hover:bg-black transition-colors"></div>
                        <div className="w-[70%] h-[1.5px] bg-gray-600 rounded-full group-hover:bg-black transition-colors"></div>
                        <div className="w-full h-[1.5px] bg-gray-600 rounded-full group-hover:bg-black transition-colors"></div>
                        <div className="absolute -bottom-1 -right-1 w-0 h-0 border-l-[3px] border-l-transparent border-t-[3px] border-t-gray-600 border-r-[3px] border-r-transparent opacity-0"></div>
                    </div>
                </div>
                <button className="flex items-center gap-1.5 px-3 py-1 bg-white rounded-[10px] text-[11px] font-bold text-gray-500 shadow-sm border border-gray-100 hover:bg-gray-50 transition-all">
                    Filters <div className="w-2.5 h-[1.5px] bg-gray-300 rounded-full flex flex-col gap-[1.5px] items-end"><div className="w-full h-[1px] bg-gray-400"></div><div className="w-1/2 h-[1px] bg-gray-400"></div></div>
                </button>
            </div>

            {/* List */}
            <div className="flex flex-col gap-1 overflow-y-auto pr-1 scrollbar-none pt-1">
                <style>{`.scrollbar-none::-webkit-scrollbar { display: none; }`}</style>
                <ReferrerItem name="Dribbble" value="$227,459" percent="43%" icon={Dribbble} color="bg-pink-50 text-pink-500" isRed />
                <ReferrerItem name="Instagram" value="$142,823" percent="27%" icon={Instagram} color="bg-orange-50 text-orange-500" />
                <ReferrerItem name="Behance" value="$89,935" percent="11%" icon={Globe} color="bg-blue-50 text-blue-600" />
                <ReferrerItem name="Google" value="$37,028" percent="7%" icon={Globe} color="bg-green-50 text-green-500" />
            </div>
        </div>

        {/* Right: Deals Chart */}
        <div className="bg-[#f3f4f6] rounded-[24px] p-3.5 flex flex-col h-full border border-gray-100/50 shadow-inner relative">
            {/* Header */}
            <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2 -ml-1">
                    <BarChart3 className="w-4 h-4 text-gray-700" />
                    <ChevronDown className="w-3 h-3 text-gray-400" />
                </div>
                <button className="flex items-center gap-2 px-2.5 py-1 bg-white rounded-full text-[10px] font-bold text-gray-600 shadow-sm border border-gray-100 hover:bg-gray-50 transition-all">
                    Filters <ListFilter className="w-2.5 h-2.5 text-gray-400" />
                </button>
            </div>

            {/* Chart Area */}
            <div className="flex-1 flex items-end justify-between gap-1.5 pb-2 px-1 h-full">
                <ChartBar height="55%" type="behance" isHatched />
                <ChartBar height="92%" type="dribbble" />
                <ChartBar height="50%" type="google" />
                <ChartBar height="40%" type="instagram" />
                <ChartBar height="80%" type="bag" isHatched />
            </div>

            {/* Bottom Label */}
            <div className="mt-2.5 flex flex-col ml-0.5">
                <div className="text-[11px] font-bold text-gray-500/80 leading-none mb-1.5">Deals amount</div>
                <div className="text-[12px] font-black text-gray-900 flex items-center gap-0.5 cursor-pointer leading-none hover:text-black transition-colors">
                    by referrer category
                    <ChevronDown className="w-3 h-3 text-gray-400 ml-0.5" />
                </div>
            </div>
        </div>
    </div>
);


export default MainDashboard;
