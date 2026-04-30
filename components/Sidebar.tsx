'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { useIntlayer, useLocale } from 'next-intlayer';
import { Locales } from 'intlayer';

const Sidebar = () => {
    const content = useIntlayer('sidebar');
    const { locale, setLocale } = useLocale();
    const [isOpen, setIsOpen] = useState(false);
    const [showLocaleMenu, setShowLocaleMenu] = useState(false);
    const localeMenuRef = useRef<HTMLDivElement>(null);

    const toggleSidebar = () => setIsOpen(!isOpen);

    // Close locale menu when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (localeMenuRef.current && !localeMenuRef.current.contains(event.target as Node)) {
                setShowLocaleMenu(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const NavIcon = ({ children, active = false, badge = false }: { children: React.ReactNode, active?: boolean, badge?: boolean }) => (
        <div className={`
            relative flex items-center justify-center w-10 h-10 rounded-xl transition-all duration-200 cursor-pointer group
            ${active ? 'bg-[#363058] text-white' : 'text-[#a199d2] hover:bg-[#272149] hover:text-white'}
        `}>
            {children}
            {badge && (
                <span className="absolute top-2 right-2 w-2 h-2 bg-[#ff5c5c] rounded-full border border-[#1e1b3a]" />
            )}
        </div>
    );

    return (
        <>
            {/* Mobile Hamburger Toggle */}
            {!isOpen && <button
                onClick={toggleSidebar}
                className="lg:hidden fixed top-6 left-6 z-50 p-2 bg-[#1e1b3a] rounded-lg text-white border border-[#363058] shadow-lg"
            >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
            </button>}

            {/* Narrow Sidebar */}
            <aside className={`
                fixed top-5 bottom-5 left-[10px] z-40 w-[70px] bg-[#1e1b3a] border border-[#363058] rounded-2xl flex flex-col items-center py-6 transition-all duration-300 ease-in-out shadow-2xl
                ${isOpen ? 'translate-x-0' : '-translate-x-[120%] lg:translate-x-0'}
            `}>

                {/* Top Section */}
                <div className="flex flex-col items-center gap-2 mb-8">
                    <Image
                        src="/assets/brand.png"
                        alt="Logo"
                        width={32}
                        height={32}
                    />
                    <span className="text-[10px] font-bold text-white/50 uppercase tracking-tighter border border-[#363058] px-1 rounded-xl bg-[#272149]">
                        {content.beta}
                    </span>
                </div>

                {/* Middle Section (Main Nav) */}
                <div className="flex-1 flex flex-col gap-4">
                    <NavIcon active>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></svg>
                    </NavIcon>
                    <NavIcon>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line></svg>
                    </NavIcon>
                    <NavIcon>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                    </NavIcon>
                    <NavIcon>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"></path></svg>
                    </NavIcon>
                    <NavIcon>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>
                    </NavIcon>
                </div>

                {/* Bottom Section */}
                <div className="flex flex-col gap-4 mt-auto mb-2">
                    {/* Language Switcher */}
                    <div className="relative">
                        <button
                            onClick={() => setShowLocaleMenu(!showLocaleMenu)}
                            className={`
                                relative flex items-center justify-center w-10 h-10 rounded-xl transition-all duration-200 cursor-pointer group
                                ${showLocaleMenu ? 'bg-[#363058] text-white' : 'text-[#a199d2] hover:bg-[#272149] hover:text-white'}
                            `}
                        >
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
                            <span className="absolute -top-1 -right-1 text-[8px] font-bold bg-[#363058] px-1 rounded-sm uppercase border border-[#a199d2]/20">{locale}</span>
                        </button>

                        {/* Locale Popover */}
                        {showLocaleMenu && (
                            <div
                                ref={localeMenuRef}
                                className="absolute left-full ml-4 bottom-0 bg-[#1e1b3a] border border-[#363058] rounded-xl p-2 shadow-2xl animate-in fade-in slide-in-from-left-2 duration-200 z-50 min-w-[60px]"
                                onClick={(e) => e.stopPropagation()}
                            >
                                <button
                                    type="button"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        e.stopPropagation();
                                        setLocale(Locales.ENGLISH);
                                        setShowLocaleMenu(false);
                                    }}
                                    className={`w-full px-3 py-1.5 rounded-lg text-xs font-bold mb-1 transition-colors ${locale === Locales.ENGLISH ? 'bg-[#363058] text-white' : 'text-[#a199d2] hover:text-white hover:bg-[#272149]'}`}
                                >
                                    EN
                                </button>
                                <button
                                    type="button"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        e.stopPropagation();
                                        setLocale(Locales.FRENCH);
                                        setShowLocaleMenu(false);
                                    }}
                                    className={`w-full px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${locale === Locales.FRENCH ? 'bg-[#363058] text-white' : 'text-[#a199d2] hover:text-white hover:bg-[#272149]'}`}
                                >
                                    FR
                                </button>
                            </div>
                        )}
                    </div>

                    <NavIcon badge>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>
                    </NavIcon>
                    <NavIcon badge>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
                    </NavIcon>
                    <NavIcon>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
                    </NavIcon>

                    {/* User Avatar */}
                    <div className="relative mt-2 cursor-pointer">
                        <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#363058] to-[#4a4277] border border-[#5c548a] overflow-hidden">
                            {/* Placeholder for user image */}
                            <div className="w-full h-full flex items-center justify-center text-[10px] text-white font-bold">JD</div>
                        </div>
                        <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-[#1e1b3a] rounded-sm" />
                    </div>
                </div>
            </aside>

            {/* Mobile Overlay */}
            {isOpen && (
                <div
                    onClick={toggleSidebar}
                    className="fixed inset-0 bg-black/60 backdrop-blur-sm z-30 lg:hidden"
                />
            )}
        </>
    );
};

export default Sidebar;
