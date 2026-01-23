import React from 'react';
import { motion } from 'framer-motion';
import { useState } from 'react';
import Navbar from './Navbar.jsx';
import  three from '../../src/assets/three.jpeg'
import  Product from './Display.jsx'
import AboutSection from './About.jsx';
import ContactSection from './Contact.jsx';
import ScrollToTop from './ScrollToTop.jsx';
import Footer from './Footer.jsx';

const CrackerHero = () => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className="min-h-screen bg-[#fdfaf5] text-[#4a3728] selection:bg-orange-200">
            <Navbar isOpen={isOpen} setIsOpen={setIsOpen} />


            {/* Hero Body */}
            <main className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center pt-4 md:pt-20">
                {/* TEXT CONTENT */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="order-2 md:order-1 text-center md:text-left"
                >
                    <span className="uppercase tracking-[0.3em] text-xs md:text-sm font-bold text-orange-600 block mb-2">
                        New Size Alert
                    </span>
                    <h1 className="text-4xl md:text-5xl lg:text-7xl font-black leading-tight mb-6 text-stone-900">
                        KRIPSY <br />
                        <span className="text-orange-500 italic" style={{ fontFamily: "'Syne', sans-serif" }}>
                            CRUNCH
                        </span>
                    </h1>
                    <p className="text-base md:text-lg max-w-md mx-auto md:mx-0 leading-relaxed text-stone-600">
                        Ammie Kripsy Crunch is a proudly made Nigerian snack brand that brings you delicious, well-packaged Northern-style sweetened kulikuli and other crunchy treats made with care and quality ingredients.
                    </p>

                    <div className="mt-10 flex flex-col sm:flex-row justify-center md:justify-start gap-4">
                        <button className="bg-orange-500 text-white px-10 py-4 rounded-2xl font-black text-lg hover:bg-orange-600 transition-all shadow-xl shadow-orange-200 active:scale-95">
                            <a href="#display">Try the Crunch</a>
                        </button>
                    </div>
                </motion.div>

                {/* IMAGE SECTION WITH AMAZING BORDERS */}
                <motion.div
                    className="relative flex justify-center order-1 md:order-2"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                >
                    {/* Animated background shape */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-amber-100 rounded-[30%_70%_70%_30%_/_30%_30%_70%_70%] animate-[pulse_8s_infinite] z-0" />

                    {/* The Image Container with Rounded Borders */}
                    <div className="relative z-10 p-4">
                        <motion.div
                            animate={{ y: [0, -15, 0] }}
                            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                            className="relative shadow-2xl overflow-hidden rounded-[2rem] md:rounded-[4rem] border-[12px] border-white"
                        >
                            <img
                                src ={three}
                                alt="Cracker Bag"
                                className="w-full h-auto max-w-[400px] object-cover scale-110"
                            />
                        </motion.div>

                        {/* Decorative "Stamp" or Badge */}
                        <div className="absolute -bottom-4 -right-4 bg-stone-900 text-white w-20 h-20 rounded-full flex items-center justify-center text-center text-[10px] font-bold uppercase tracking-tighter rotate-12 z-20 shadow-lg border-4 border-white">
                            Fresh <br />  tasty snacks
                        </div>
                    </div>
                </motion.div>
            </main>

             <Product />   
             <AboutSection /> 
                <ContactSection />
                <ScrollToTop />
                <Footer />  
        </div>

     



    );
};

export default CrackerHero;