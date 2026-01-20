import React from 'react';
import { motion } from 'framer-motion';

const Footer = () => {
    return (
        <footer className="bg-stone-900 text-stone-100 pt-20 pb-10 overflow-hidden">
            <div className="container mx-auto px-6">

                {/* TOP SECTION: Newsletter */}
                <div className="bg-orange-500 rounded-[2.5rem] p-8 md:p-12 mb-20 flex flex-col md:flex-row items-center justify-between gap-8 transform -rotate-1 shadow-2xl">
                    <div className="text-center md:text-left">
                        <h3 className="text-3xl md:text-4xl font-black text-stone-900 leading-none" style={{ fontFamily: "'Syne', sans-serif" }}>
                            NEVER MISS <br /> A CRUNCH.
                        </h3>
                        <p className="text-orange-100 mt-2 font-bold uppercase tracking-widest text-sm">Join the flavor club</p>
                    </div>

                    <div className="flex w-full md:w-auto gap-2">
                        <input
                            type="email"
                            placeholder="Your Email"
                            className="bg-white/20 border-2 border-orange-400 rounded-2xl px-6 py-4 w-full md:w-72 text-white placeholder:text-orange-100 focus:outline-none focus:bg-white/30 transition"
                        />
                        <button className="bg-stone-900 text-white px-8 py-4 rounded-2xl font-black hover:bg-black transition shadow-lg">
                            JOIN
                        </button>
                    </div>
                </div>

                {/* MIDDLE SECTION: Links & Branding */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    <div className="col-span-1 md:col-span-2">
                        <h2 className="text-4xl font-black italic tracking-tighter mb-6" style={{ fontFamily: "'Syne', sans-serif" }}>
                            Ammie <span className="text-orange-500">Krispy Crunch</span>
                        </h2>
                        <p className="text-stone-400 max-w-sm leading-relaxed">
                            Our mission is to offer snacks that not only taste amazing but also reflect the rich culinary heritage of Nigeria — with a modern twist for today’s taste buds. Every bite is crispy, flavorful, and made with love.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-black uppercase tracking-widest text-orange-500 mb-6 text-sm">Explore</h4>
                        <ul className="space-y-4 font-bold">
                            <li><a href="#display" className="hover:text-orange-500 transition">Shop All</a></li>
                            <li><a href="#" className="hover:text-orange-500 transition">Wholesale</a></li>
                            <li><a href="#about" className="hover:text-orange-500 transition">Our Story</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-black uppercase tracking-widest text-orange-500 mb-6 text-sm">Say Hello</h4>
                        <ul className="space-y-4 font-bold text-stone-400">
                            <li>Ogbomoso, Nigeria</li>
                            <li className="text-stone-100"> ammie_kripsycrunch</li>
                            <li className="flex gap-4 pt-2">
                                {/* Simple Social Icons */}
                                <div className="flex items-center gap-4">
                                    {/* Instagram Icon */}
                                    <a
                                        href="https://www.instagram.com/ammie_krispycrunch" // ← Replace with your real Instagram profile URL
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group"
                                    >
                                        <div className="
      w-10 h-10 md:w-11 md:h-11 
      bg-gradient-to-br from-[#f09433] via-[#e6683c] to-[#dc2743] 
      rounded-xl flex items-center justify-center 
      shadow-md hover:shadow-xl 
      transform hover:scale-110 transition-all duration-300
    ">
                                            <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
                                                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.332.014 7.052.072 2.579.227.227 2.579.072 7.052.014 8.332 0 8.741 0 12c0 3.259.014 3.668.072 4.948.155 4.473 2.507 6.825 6.98 6.98C8.332 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.473-.155 6.825-2.507 6.98-6.98.058-1.28.072-1.689.072-4.948 0-3.259-.014-3.668-.072-4.948-.155-4.473-2.507-6.825-6.98-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zm0 10.162a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 11-2.88 0 1.44 1.44 0 012.88 0z" />
                                            </svg>
                                        </div>
                                    </a>

                                    {/* TikTok Icon */}
                                    <a
                                        href="https://www.tiktok.com/@ammie_kripsycrunch" // ← Replace with your real TikTok profile URL
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group"
                                    >
                                        <div className="
      w-10 h-10 md:w-11 md:h-11 
      bg-gradient-to-br from-[#000] via-[#111] to-[#000] 
      rounded-xl flex items-center justify-center 
      shadow-md hover:shadow-xl 
      transform hover:scale-110 transition-all duration-300
      relative overflow-hidden
    ">
                                            {/* TikTok music note style accent */}
                                            <div className="absolute inset-0 bg-gradient-to-br from-[#ee1d52] via-[#000] to-[#000] opacity-30 group-hover:opacity-50 transition-opacity" />

                                            <svg className="w-7 h-7 text-white relative z-10" viewBox="0 0 24 24" fill="currentColor">
                                                <path d="M12.53.02C13.84.02 15.14 0 16.44 0c.08 1.53.63 3.09 1.81 4.13 1.26 1.11 2.78 1.62 4.27 1.79V8.7c-1.44-.08-2.9-.5-4.2-1.47-1.53-1.13-2.56-2.87-2.83-4.58v13.02c0 3.84-3.12 6.96-6.96 6.96-1.92 0-3.68-.78-4.94-2.04-1.26-1.26-2.04-3.02-2.04-4.94 0-3.84 3.12-6.96 6.96-6.96.92 0 1.8.18 2.6.51v4.5c-.8-.3-1.66-.45-2.52-.45-2.34 0-4.26 1.92-4.26 4.26 0 2.34 1.92 4.26 4.26 4.26 2.34 0 4.26-1.92 4.26-4.26V.02z" />
                                            </svg>
                                        </div>
                                    </a>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* BOTTOM SECTION: Copyright */}
                <div className="border-t border-stone-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-stone-500 text-sm font-medium">
                    <p>© 2026 Ammie Krispy Crunch. All rights reserved.</p>
                    <div className="flex gap-8">
                        <a href="" className="hover:text-white transition">Privacy Policy</a>
                        <a href="" className="hover:text-white transition">Shipping Info</a>
                    </div>
                </div>

            </div>
        </footer>
    );
};

export default Footer;