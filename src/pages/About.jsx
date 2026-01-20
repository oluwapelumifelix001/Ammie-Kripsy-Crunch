import React from 'react';
import { motion } from 'framer-motion';
import three from '../../src/assets/3300-2.jpeg'; // ← replace with your real hero/about image (ideally high-res, warm tones)

const AboutSection = () => {
    return (
        <section className="py-16 md:py-24 bg-gradient-to-b from-[#fdfaf5] to-[#fffaf0] overflow-hidden" id='about'>
            <div className="container mx-auto px-5 sm:px-8 lg:px-12 max-w-7xl">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 xl:gap-20 items-center">

                    {/* IMAGE + DECORATIVE SIDE – now more elegant & floating */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.92 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="relative order-2 lg:order-1"
                    >

                        <div className="
              relative z-10 
              rounded-3xl md:rounded-4xl overflow-hidden
              border-[12px] md:border-[16px] border-white/80 backdrop-blur-sm
              shadow-2xl shadow-black/10
              transform rotate-[-2deg] md:rotate-[-3deg]
              transition-transform duration-700
              hover:rotate-0 hover:shadow-3xl
            ">
                            <img
                                src={three}
                                alt="Crafting Ammie Krispy Crunch with love"
                                className="w-full h-[380px] xs:h-[420px] sm:h-[480px] lg:h-[540px] xl:h-[620px] object-cover"
                            />
                        </div>


                        <div className="absolute -top-12 -left-8 md:-top-16 md:-left-12 w-48 h-48 md:w-72 md:h-72 bg-gradient-to-br from-orange-200/40 to-amber-100/30 rounded-full blur-3xl opacity-60 animate-slow-pulse pointer-events-none" />
                        <div className="absolute -bottom-16 -right-10 md:-bottom-20 md:-right-16 w-64 h-64 md:w-96 md:h-96 bg-gradient-to-tl from-amber-300/30 to-transparent rounded-full blur-3xl opacity-50 animate-slow-pulse delay-1000 pointer-events-none" />
                    </motion.div>

                    {/* TEXT SIDE – more spacious & premium */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9, delay: 0.25, ease: "easeOut" }}
                        className="order-1 lg:order-2"
                    >
                        <span className="inline-block px-4 py-2 bg-orange-100/70 backdrop-blur-sm rounded-full text-orange-700 font-semibold text-xs sm:text-sm tracking-wider uppercase mb-6">
                            Our Story
                        </span>

                        <h2
                            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-tight text-stone-900"
                            style={{ fontFamily: "'Syne', system-ui, sans-serif" }}
                        >
                            More Than Just
                            <br className="hidden sm:block" />
                            <span className="bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 bg-clip-text text-transparent">
                                {" "}A Crunch
                            </span>
                        </h2>

                        <div className="mt-6 md:mt-8 space-y-5 md:space-y-7 text-base sm:text-lg md:text-xl text-stone-700 leading-relaxed font-light">
                            <p>
                                Born in the heart of Nigeria from a deep love for authentic Northern flavors,
                                <span className="font-semibold text-stone-900"> Ammie Krispy Crunch</span> exists to deliver joy in every bite.
                            </p>
                            <p>
                                We sell on retail and wholesale a variety of crunchy snacks, including our signature sweetened kulikuli, available for Party Souvenirs and also delivery.
                            </p>
                        </div>

                        {/* Features – modern cards style */}
                        <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 gap-5 md:gap-6">
                            {[
                                { text: "100% Natural Ingredients" },
                                { text: "Instant delivery" },
                                { text: "Party Souvenirs" },
                            ].map((feature, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.4 + i * 0.15 }}
                                    className="flex items-center gap-3 bg-white/60 backdrop-blur-sm px-4 py-3 rounded-2xl border border-white/80 shadow-sm"
                                >
                                    <div className="w-8 h-8 bg-gradient-to-br from-orange-400 to-amber-500 rounded-full flex items-center justify-center text-white font-bold shadow-md text-sm">
                                        ✓
                                    </div>
                                    <span className="font-medium text-stone-800 text-sm md:text-base">{feature.text}</span>
                                </motion.div>
                            ))}
                        </div>

                        {/* CTA Button – premium feel */}
                        <motion.a
                            href="#contact" // ← change to your actual about/learn more page or section
                            whileHover={{ scale: 1.03, y: -4 }}
                            whileTap={{ scale: 0.97 }}
                            className="
                mt-10 md:mt-12 inline-flex items-center gap-3
                bg-gradient-to-r from-stone-900 to-stone-800
                text-white px-8 py-4 md:px-10 md:py-5 rounded-2xl
                font-bold text-base md:text-lg shadow-xl shadow-stone-900/20
                hover:from-orange-600 hover:to-amber-600 hover:shadow-orange-600/30
                transition-all duration-400
              "
                        >
                            Discover Our Journey
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </motion.a>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default AboutSection;