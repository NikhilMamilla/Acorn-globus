import React, { useState } from 'react';
import { ChevronDown, Dribbble, ShoppingBag, ArrowUpRight } from 'lucide-react';

const SalesManagementSection = () => {
    const [isExpanded, setIsExpanded] = useState(true);

    return (
        <div className="flex flex-col gap-1 w-full">
            {/* Header Columns Labels */}
            <div className="flex items-center px-5 text-[8px] font-black text-gray-400 uppercase tracking-[0.15em] mb-[-2px] opacity-70 h-[10px] mt-0.5">
                <span className="w-[110px]">Sales</span>
                <span className="w-[90px]">Revenue</span>
                <span className="w-[90px]">Leads</span>
                <span className="w-[45px]">KPI</span>
                <span className="w-[90px]">W/L</span>
            </div>

            {/* Armin A. Row */}
            <SalesRow
                name="Armin A."
                rev="$209,633"
                leadDark="41"
                leadLight="118"
                kpi="0.84"
                wlPercent="31%"
                wlDark="12"
                wlLight="29"
                avatar="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=100&auto=format&fit=crop"
            />

            {/* Mikasa A. Expandable Row */}
            <div className={`flex flex-col rounded-[24px] transition-all duration-300 ${isExpanded ? 'bg-gradient-to-b from-[#f5f3ff] via-[#fff1f2] to-[#ffedd5] p-[1.5px] shadow-sm border border-pink-100/40 relative' : 'bg-transparent'}`}>
                <SalesRow
                    name="Mikasa A."
                    rev="$156,841"
                    leadDark="54"
                    leadLight="103"
                    kpi="0.89"
                    wlPercent="39%"
                    wlDark="21"
                    wlLight="33"
                    avatar="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop"
                    isExpanded={isExpanded}
                    onToggle={() => setIsExpanded(!isExpanded)}
                />

                {isExpanded && (
                    <div className="px-5 pb-3 pt-1.5 flex flex-col gap-1.5 animate-in fade-in slide-in-from-top-1 duration-300 h-[322px] overflow-hidden">
                        {/* Badges Row - Very Compact */}
                        <div className="flex items-center gap-1 h-[20px]">
                            <Badge text="Top sales 💪" />
                            <Badge text="Sales streak 🔥" />
                            <Badge text="Top review 👍" />
                        </div>

                        {/* Work with platforms */}
                        <div className="flex flex-col gap-1.5">
                            <div className="flex items-center justify-between h-[14px]">
                                <h3 className="text-[10px] font-black text-gray-800 tracking-tight">Work with platforms</h3>
                                <div className="flex items-center gap-1 scale-[0.8] origin-right">
                                    <span className="bg-[#e84c6b] text-white text-[8px] font-black px-1 py-0.5 rounded-full flex items-center gap-0.5 shadow-xs">
                                        <ChevronDown className="w-2 h-2 rotate-180 stroke-[4]" /> 3
                                    </span>
                                    <span className="bg-[#e84c6b] text-white text-[8px] font-black px-1.5 py-0.5 rounded-full shadow-xs">
                                        $156,841
                                    </span>
                                </div>
                            </div>

                            {/* COMPRESSED Platform Tiles Layout - Two Column Structure */}
                            <div className="flex gap-2.5 h-[110px]">
                                {/* Left Column: Dribbble (Fixed Height) */}
                                <div className="w-[180px] bg-white rounded-[18px] border border-white/60 shadow-xs relative overflow-hidden flex flex-col p-3 h-full shrink-0">
                                    <div className="absolute top-0 right-0 bottom-0 w-[45%] bg-[repeating-linear-gradient(45deg,#f8f9fa,#f8f9fa_2.5px,#ffffff_2.5px,#ffffff_5px)] opacity-100 border-l border-gray-50/50"></div>
                                    <div className="flex items-center gap-1.5 mb-auto relative z-10">
                                        <div className="w-5.5 h-5.5 rounded-lg bg-[#fff1f2] flex items-center justify-center text-[#e84c6b]">
                                            <Dribbble className="w-3.5 h-3.5" />
                                        </div>
                                        <span className="text-[10.5px] font-black text-gray-800 tracking-tight">Dribbble</span>
                                    </div>
                                    <div className="relative z-10 mt-auto flex items-baseline gap-1.5">
                                        <span className="text-[20px] font-black text-gray-900 tracking-tighter leading-none">45.3%</span>
                                        <span className="text-[16px] font-bold text-gray-200 tracking-tighter leading-none tabular-nums">$71,048</span>
                                    </div>
                                </div>

                                {/* Right Column: Composed Area (Instagram, Google, Other) */}
                                <div className="flex-1 flex flex-col gap-1.5 h-full">
                                    <div className="flex gap-2 h-[76px]">
                                        {/* Instagram Card - Compact Height */}
                                        <div className="flex-1 bg-white rounded-[18px] p-3 border border-white/60 shadow-xs flex flex-col justify-between">
                                            <div className="flex items-center gap-1.5">
                                                <InstagramIcon className="w-5 h-5" />
                                                <span className="text-[10.5px] font-black text-gray-800 tracking-tight">Instagram</span>
                                            </div>
                                            <div className="flex items-baseline gap-1 leading-none mb-0.5">
                                                <span className="text-[13px] font-black text-gray-900">28.1%</span>
                                                <span className="text-[10px] font-bold text-gray-200">$44,072</span>
                                            </div>
                                        </div>

                                        {/* Google & 5.4% Column */}
                                        <div className="w-[110px] flex flex-col gap-1.5 shrink-0">
                                            <div className="flex-1 bg-white rounded-[18px] border border-white/60 shadow-xs relative overflow-hidden p-2 flex flex-col justify-between">
                                                <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,#fcfcfc,#fcfcfc_2px,#ffffff_2px,#ffffff_4px)] opacity-100"></div>
                                                <div className="flex items-center gap-1 relative z-10">
                                                    <GoogleIcon className="w-4.5 h-4.5" />
                                                    <span className="text-[10px] font-black text-gray-800 tracking-tight">Google</span>
                                                </div>
                                                <div className="flex items-baseline gap-1 relative z-10 leading-none">
                                                    <span className="text-[12px] font-black text-gray-900">14.1%</span>
                                                    <span className="text-[9px] font-bold text-gray-200">$22,114</span>
                                                </div>
                                            </div>
                                            <div className="h-[28px] bg-white rounded-full border border-white/60 shadow-xs flex items-center px-3 justify-between">
                                                <div className="flex items-center gap-1">
                                                    <div className="w-2 h-2 rounded-full bg-black"></div>
                                                    <div className="w-[2px] h-2.5 rounded-full bg-black"></div>
                                                    <div className="w-[2px] h-2.5 rounded-full bg-black"></div>
                                                    <span className="text-[10px] font-black text-gray-900 ml-0.5">5.4%</span>
                                                </div>
                                                <span className="text-[9px] font-bold text-gray-200 tabular-nums">$8,469</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Bottom: Other Pill Row - Positioned under Instagram / Google */}
                                    <div className="bg-white rounded-full px-4 border border-white/60 shadow-xs flex items-center justify-between h-[28px]">
                                        <div className="flex items-center gap-2">
                                            <ShoppingBagIcon className="w-4 h-4" />
                                            <span className="text-[10.5px] font-black text-gray-800 tracking-tight">Other</span>
                                        </div>
                                        <div className="flex items-baseline gap-2.5">
                                            <span className="text-[12px] font-black text-gray-900 leading-none">7.1%</span>
                                            <span className="text-[10.5px] font-bold text-gray-200 leading-none tabular-nums">$11,135</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* LOCKED Sales Dynamic Chart Area - EXTREME FIDELITY MATCH */}
                        <div className="flex flex-col flex-1 min-h-[145px] mt-1.5 overflow-visible">
                            <div className="flex items-center justify-between h-[16px] mb-2 px-1">
                                <h3 className="text-[11px] font-black text-gray-800 tracking-tight uppercase">Sales dynamic</h3>
                                <ArrowUpRight className="w-3.5 h-3.5 text-gray-400 cursor-pointer hover:text-gray-900 transition-colors" />
                            </div>

                            <div className="relative flex-1 rounded-[18px] overflow-visible">
                                {/* Week Labels at the TOP */}
                                <div className="absolute inset-x-0 top-0 flex justify-between px-3 h-4">
                                    {[1, 3, 5, 7, 9, 11].map(w => (
                                        <div key={w} className="flex flex-col items-center h-full">
                                            <span className="text-[9px] font-black text-gray-300 uppercase tracking-tighter">W {w}</span>
                                        </div>
                                    ))}
                                </div>

                                {/* VERTICAL GRID LINES */}
                                <div className="absolute inset-x-0 bottom-[22px] top-4 flex justify-between px-[14px] pointer-events-none">
                                    {[1, 3, 5, 7, 9, 11].map(w => (
                                        <div key={w} className="w-[1px] bg-gray-100/40 h-full"></div>
                                    ))}
                                </div>

                                {/* JAGGED SVG CURVES */}
                                <svg className="absolute inset-x-0 top-6 bottom-10 w-full h-[65px] overflow-visible px-3" preserveAspectRatio="none" viewBox="0 0 400 100">
                                    {/* DOTTED JAGGED LINE */}
                                    <path
                                        d="M0,60 L5,65 L10,58 L15,62 L20,55 L25,58 L30,48 L35,52 L40,42 L45,45 L50,38 L55,42 L60,35 L65,38 L70,30 L75,32 L80,38 L85,35 L90,42 L95,40 L100,50 L105,48 L110,55 L115,52 L120,60 L125,58 L130,65 L135,62 L140,75 L145,72 L150,78 L155,75 L160,82 L165,80 L170,75 L175,78 L180,65 L185,68 L190,60 L195,62 L200,75 L205,72 L210,80 L215,78 L220,85 L225,82 L230,80 L235,82 L240,88 L245,85 L250,82 L255,85 L260,88 L265,85 L270,80 L275,75 L280,68 L285,72 L290,60 L295,65 L300,55 L305,58 L310,65 L315,62 L320,68 L325,65 L330,75 L335,72 L340,85 L345,82 L350,78 L355,80 L360,75 L365,72 L370,80 L375,78 L380,85 L385,82 L390,75 L395,78 L400,70"
                                        fill="none"
                                        stroke="#e84c6b"
                                        strokeWidth="1"
                                        strokeDasharray="2 2"
                                        opacity="0.25"
                                    />
                                    {/* SOLID JAGGED RED LINE */}
                                    <path
                                        d="M0,80 L5,82 L10,78 L15,80 L20,75 L25,78 L30,72 L35,75 L40,68 L45,70 L50,65 L55,68 L60,62 L65,65 L70,60 L75,62 L80,65 L85,62 L90,68 L95,65 L100,60 L105,62 L110,55 L115,58 L120,52 L125,55 L130,48 L135,50 L140,42 L145,45 L150,40 L155,42 L160,35 L165,38 L170,30 L175,32 L180,38 L185,35 L190,42 L195,40 L200,48 L205,45 L210,55 L215,52 L220,60 L225,58 L230,65 L235,62 L240,75 L245,72 L250,68 L255,70 L260,82 L265,80 L270,68 L275,70 L280,85 L285,82 L290,95 L295,92 L300,88 L305,90 L310,85 L315,87 L320,80 L325,82 L330,75 L335,77 L340,70 L345,72 L350,65 L355,67 L360,60 L365,62 L370,55 L375,57 L380,50 L385,52 L390,45 L395,47 L400,40"
                                        fill="none"
                                        stroke="#e84c6b"
                                        strokeWidth="2.2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>

                                {/* STATUS BAR - Segmented across width */}
                                <div className="absolute bottom-5 left-3 right-3 h-[4px] rounded-full flex overflow-hidden">
                                    <div className="w-[18%] h-full bg-gradient-to-r from-red-400 to-yellow-300"></div>
                                    <div className="w-[10%] h-full bg-transparent"></div> {/* Gap for Behance */}
                                    <div className="w-[20%] h-full bg-[#93e46c]"></div>
                                    <div className="w-[10%] h-full bg-transparent"></div> {/* Gap for Dribbble */}
                                    <div className="w-[25%] h-full bg-gradient-to-r from-red-400 via-orange-300 to-yellow-300"></div>
                                    <div className="w-[10%] h-full bg-transparent"></div> {/* Gap for Avatar */}
                                    <div className="w-[7%] h-full bg-[#6ef14e]"></div>
                                </div>

                                {/* ITEM MARKERS - CLEAN INTEGRATED CHIPS */}
                                <div className="absolute bottom-[2px] left-3 right-3 h-10 pointer-events-none">
                                    {/* Behance */}
                                    <div className="absolute left-[23%] -translate-x-1/2 bottom-0.5 flex flex-col items-center">
                                        <div className="relative">
                                            <div className="w-4.5 h-4.5 rounded-[5px] bg-[#0057ff] flex items-center justify-center text-white text-[7.5px] font-black shadow-sm">Bē</div>
                                            <div className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-[#e84c6b] rounded-full border border-white flex items-center justify-center">
                                                <ChevronDown className="w-2 h-2 text-white rotate-180 stroke-[4]" />
                                            </div>
                                        </div>
                                    </div>

                                    {/* Dribbble */}
                                    <div className="absolute left-[53%] -translate-x-1/2 bottom-0.5 flex flex-col items-center">
                                        <div className="relative">
                                            <div className="w-4.5 h-4.5 rounded-[5px] bg-[#ea4c89] flex items-center justify-center shadow-sm">
                                                <Dribbble className="w-3 h-3 text-white" />
                                            </div>
                                            <div className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-[#111827] rounded-full border border-white flex items-center justify-center">
                                                <ChevronDown className="w-2 h-2 text-white stroke-[4]" />
                                            </div>
                                        </div>
                                    </div>

                                    {/* Avatar Marker */}
                                    <div className="absolute left-[88%] -translate-x-1/2 bottom-0.5 flex flex-col items-center">
                                        <div className="relative">
                                            <div className="w-[19px] h-[19px] rounded-full border border-white shadow-sm bg-gray-50 overflow-hidden">
                                                <img src="https://i.pravatar.cc/100?u=mikasa" className="w-full h-full object-cover" />
                                            </div>
                                            <div className="absolute -top-1 -right-1.2 w-3 h-3 bg-[#e84c6b] rounded-full border border-white flex items-center justify-center">
                                                <StarIcon className="w-1.5 h-1.5 text-white fill-white" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Eren Y. Row */}
            <SalesRow
                name="Eren Y."
                rev="$117,115"
                leadDark="22"
                leadLight="84"
                kpi="0.79"
                wlPercent="32%"
                wlDark="7"
                wlLight="15"
                avatar="https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=100&auto=format&fit=crop"
            />
        </div>
    );
};

const SalesRow = ({ name, rev, leadDark, leadLight, kpi, wlPercent, wlDark, wlLight, avatar, isExpanded, onToggle }) => (
    <div className={`flex items-center px-4 py-2 rounded-full bg-white transition-all border border-gray-100/50 shadow-xs h-[40px] shrink-0 ${!isExpanded ? 'hover:shadow-sm' : 'border-pink-100/40 relative z-10'}`}>
        <div className="flex items-center gap-2 w-[110px] shrink-0">
            <div className="w-[30px] h-[30px] rounded-full overflow-hidden border border-gray-100 shadow-xs shrink-0 bg-gray-50 flex-none">
                <img src={avatar} className="w-full h-full object-cover" />
            </div>
            <span className="text-[11.5px] font-black text-gray-800 tracking-tight truncate">{name}</span>
        </div>

        <span className="text-[12.5px] font-black text-gray-900 w-[90px] tabular-nums shrink-0">{rev}</span>

        <div className="flex items-center gap-1 w-[90px] shrink-0">
            <div className="h-[20px] min-w-[32px] px-2.5 bg-[#111827] text-white rounded-full flex items-center justify-center text-[11px] font-black leading-none">{leadDark}</div>
            <div className="h-[20px] min-w-[32px] px-2 bg-gray-50 text-gray-400 rounded-full flex items-center justify-center text-[10px] font-black leading-none border border-gray-100/50">{leadLight}</div>
        </div>

        <span className="text-[11.5px] font-black text-gray-900 w-[45px] shrink-0">{kpi}</span>

        <div className="flex items-center gap-1 w-[90px] shrink-0">
            <span className="text-[10px] font-bold text-gray-400 w-7 tabular-nums">{wlPercent}</span>
            <div className="h-[20px] min-w-[32px] px-2.5 bg-[#111827] text-white rounded-full flex items-center justify-center text-[11px] font-black leading-none">{wlDark}</div>
            <div className="h-[20px] min-w-[32px] px-2 bg-gray-50 text-gray-400 rounded-full flex items-center justify-center text-[10px] font-black leading-none border border-gray-100/50">{wlLight}</div>
        </div>

        <div className="ml-auto flex items-center">
            {onToggle && (
                <button
                    onClick={onToggle}
                    className="w-7 h-7 rounded-full bg-[#e84c6b] text-white flex items-center justify-center shadow-sm hover:bg-[#d9445f] transition-all transform active:scale-95"
                >
                    <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} strokeWidth={4} />
                </button>
            )}
        </div>
    </div>
);

const Badge = ({ text }) => (
    <div className="px-2 py-0.5 bg-white text-gray-700 text-[8.5px] font-bold rounded-full border border-gray-100 shadow-xs cursor-default h-[16px] flex items-center">
        {text}
    </div>
);

const GoogleIcon = ({ className }) => (
    <svg className={className} viewBox="0 0 24 24">
        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05" />
        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
    </svg>
);

const InstagramIcon = ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ background: 'linear-gradient(45deg, #f09433 0%,#e6683c 25%,#dc2743 50%,#cc2366 75%,#bc1888 100%)', borderRadius: '6px', color: 'white', padding: '1.2px' }}>
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
    </svg>
);

const ShoppingBagIcon = ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path>
        <path d="M3 6h18"></path>
        <path d="M16 10a4 4 0 0 1-8 0"></path>
    </svg>
);

const StarIcon = ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
);

export default SalesManagementSection;
