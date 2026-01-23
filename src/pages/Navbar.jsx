import React, { useState } from 'react';
import logo from '/Logo.jpeg'


const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="sticky top-0 z-50 w-full flex justify-between items-center px-6 md:px-10 py-6 bg-white w-full relative">
            {/* LOGO SECTION */}
            {/* <div className="relative inline-block">
                <h2
                    className="text-1xl md:text-1xl lg:text-3xl font-black tracking-tighter italic text-stone-900 leading-tight"
                    style={{ fontFamily: "'Syne', sans-serif" }}
                >
                    Ammie <span className="text-amber-500">Krispy Crunch</span>
                </h2>
         
                <div className="hidden sm:block h-2 w-full bg-amber-200 mt-[-8px] rounded-full opacity-50 -rotate-1"></div>
            </div> */}
            <div style={{ width: '180px', maxWidth: '100%' }}>
                <img
                    src={logo}
                    alt="Logo"
                    style={{ width: '100%', height: 'auto' }}
                />
            </div>

            {/* DESKTOP LINKS - Hidden on mobile (hidden), shown on medium screens (md:flex) */}
            <div className="hidden md:flex items-center space-x-8 font-bold text-stone-800">
                <a href="#display" className="hover:text-amber-600 transition">Shop</a>
                <a href="#about" className="hover:text-amber-600 transition">Our Story</a>
                <button className="bg-[#4a3728] text-white px-6 py-2 rounded-full hover:bg-black transition">
                    <a href="#contact">Contact Us</a>
                </button>
            </div>

            {/* MOBILE HAMBURGER BUTTON - Shown on mobile, hidden on desktop */}
            <div className="md:hidden">
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="text-stone-900 focus:outline-none"
                >
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        {isOpen ? (
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        ) : (
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                        )}
                    </svg>
                </button>
            </div>


            {isOpen && (
                <div className="absolute top-20 left-0 w-full bg-white border-b border-gray-100 flex flex-col items-center space-y-4 py-6 z-50 md:hidden shadow-xl">
                    <a href="#display" className="text-xl font-bold hover:text-amber-600">Shop</a>
                    <a href="#about" className="text-xl font-bold hover:text-amber-600">Our Story</a>
                    <button className="bg-[#4a3728] text-white px-8 py-2 rounded-full">
                        <a href="#contact" className="text-xl font-bold hover:text-amber-600"> Contact Us</a>
                    </button>
                </div>
            )}
        </nav>
    );
};

export default Navbar;