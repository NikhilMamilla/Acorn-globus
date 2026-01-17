import { Search, ChevronDown, Plus } from 'lucide-react';

const Header = ({ onMenuClick }) => {
    return (
        <header className="h-[72px] bg-[#f3f2f0] flex items-center shrink-0">
            {/* Left Section: Logo & Brand - Fixed width (260 sidebar + 20 padding) to align search bar with content card */}
            <div className="flex items-center w-[280px] pl-4 h-full shrink-0">
                <div className="flex items-center gap-4">
                    {/* Logo - Aligned with sidebar rail center */}
                    <div className="w-10 h-10 bg-[#0f172a] rounded-full flex items-center justify-center cursor-pointer shadow-sm transition-transform hover:scale-105">
                        <span className="text-white font-bold text-lg">C</span>
                    </div>

                    {/* Brand Dropdown */}
                    <div className="flex items-center gap-1.5 cursor-pointer group">
                        <span className="font-bold text-[#1e293b] text-[14.5px] tracking-tight">Codename.com</span>
                        <ChevronDown className="w-3.5 h-3.5 text-gray-400 group-hover:text-gray-600 transition-colors" />
                    </div>
                </div>
            </div>

            {/* Middle Section: Search Bar - Starts perfectly at 280px mark */}
            <div className="flex-1 flex items-center">
                <div className="w-full max-w-[520px] relative group">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-gray-400 group-focus-within:text-gray-600 transition-colors" />
                    <input
                        type="text"
                        placeholder='Try searching "insights"'
                        className="w-full pl-11 pr-4 py-[10px] bg-white rounded-full text-[13.5px] text-gray-700 
                        placeholder:text-gray-400 placeholder:font-medium
                        focus:outline-none shadow-sm border border-transparent focus:border-gray-200 transition-all"
                    />
                </div>
            </div>

            {/* Right Section: Profile & Action - Pushed to the far right */}
            <div className="flex items-center gap-3 pr-5 ml-auto">
                {/* Menu & Avatar Pill */}
                <div className="flex items-center gap-3 bg-white border border-[#e7e5e1]/50 rounded-full pl-3.5 pr-1.5 py-1.5 shadow-sm hover:shadow-md transition-all cursor-pointer group">
                    {/* Hamburger Menu */}
                    <button className="text-[#1e293b] hover:text-[#e84c6b] transition-colors" onClick={onMenuClick}>
                        <svg width="18" height="14" viewBox="0 0 18 14" fill="none">
                            <rect width="18" height="2" rx="1" fill="currentColor" />
                            <rect y="6" width="18" height="2" rx="1" fill="currentColor" />
                            <rect y="12" width="18" height="2" rx="1" fill="currentColor" />
                        </svg>
                    </button>

                    {/* Avatar */}
                    <div className="w-8 h-8 rounded-full overflow-hidden border border-gray-100 shadow-sm group-hover:scale-105 transition-transform">
                        <img
                            src="https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=100&auto=format&fit=crop"
                            alt="User"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>

                {/* Plus Button */}
                <button className="w-10 h-10 bg-[#e84c6b] text-white rounded-full flex items-center justify-center shadow-lg shadow-[#e84c6b]/20 hover:scale-110 active:scale-95 transition-all">
                    <Plus className="w-5 h-5 stroke-[2.5]" />
                </button>
            </div>
        </header>
    );
};

export default Header;
