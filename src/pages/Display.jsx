import React from 'react'
import { motion } from 'framer-motion'

import one from '../assets/800-2.jpeg'
import two from '../assets/1700-1.jpeg'
import four from '../assets/3300.jpeg'

const products = [
    {
        id: 1,
        name: "Large size",
        price: "₦3,300",
        color: "from-amber-50 via-amber-100 to-amber-200",
        accent: "amber-600",
        image: four,
    },
    {
        id: 2,
        name: "Medium size",
        price: "₦1,700",
        color: "from-red-50 via-rose-100 to-rose-200",
        accent: "rose-600",
        image: two,
    },
    {
        id: 3,
        name: "Standard size",
        price: "₦800",
        color: "from-orange-50 via-amber-100 to-orange-200",
        accent: "orange-600",
        image: one,
    },
]

const ProductSection = () => {
    const whatsappNumber = "2347019577768"

    return (
        <section className="py-16 md:py-24 bg-gradient-to-b from-white via-amber-50/40 to-stone-50/70" id='display'>
            <div className="container mx-auto px-4 sm:px-6 lg:px-10 max-w-7xl">
                {/* Header – more dynamic */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 mb-12 md:mb-16">
                    <div>
                        <h2
                            className="text-4xl xs:text-5xl sm:text-6xl md:text-7xl font-black tracking-[-0.03em] leading-none text-stone-900"
                            style={{ fontFamily: "'Syne', system-ui, sans-serif" }}
                        >
                            Pick Your
                            <span className="bg-gradient-to-r from-amber-600 via-orange-500 to-amber-600 bg-clip-text text-transparent">
                                {" "}Crunch
                            </span>
                        </h2>
                        <p className="mt-3 text-lg sm:text-xl md:text-2xl text-stone-700 font-medium">
                            One bite → pure satisfaction
                        </p>
                    </div>

                    <a
                        href={`https://wa.me/${whatsappNumber}?text=Hello!%20I'm%20interested%20in%20ordering%20Ammie%20Krispy%20Crunch`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hidden sm:flex items-center gap-3 px-7 py-4 rounded-full bg-gradient-to-r from-stone-900 to-stone-800 text-white font-bold hover:from-orange-600 hover:to-amber-600 shadow-xl shadow-stone-900/20 hover:shadow-orange-600/30 transition-all duration-400"
                    >
                        Order Wholesales 
                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.198-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.074-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.816 11.816 0 0020.885 2.086z" />
                        </svg>
                    </a>
                </div>

                {/* Enhanced Grid */}
                <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 lg:gap-10 xl:gap-12">
                    {products.map((product) => (
                        <motion.div
                            key={product.id}
                            initial={{ opacity: 0, y: 40, scale: 0.94 }}
                            whileInView={{ opacity: 1, y: 0, scale: 1 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.8, delay: product.id * 0.15, ease: "easeOut" }}
                            className="group relative"
                        >
                            <div
                                className={`
                  relative overflow-hidden rounded-3xl md:rounded-2xl p-5 md:p-7 pb-10 md:pb-12
                  bg-gradient-to-br ${product.color}
                  backdrop-blur-lg border border-white/40
                  shadow-2xl shadow-black/8
                  transition-all duration-600 ease-out
                  group-hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.2)]
                  group-hover:-translate-y-4 group-hover:scale-[1.02]
                  before:content-[''] before:absolute before:inset-0 before:bg-gradient-to-t before:from-black/15 before:to-transparent before:opacity-0 group-hover:before:opacity-100 before:transition-opacity
                `}
                            >
                                <div className="relative aspect-[4/4] overflow-hidden rounded-2xl md:rounded-3xl">
                                    <motion.img
                                        whileHover={{ scale: 1.15 }}
                                        transition={{ duration: 0.9, ease: "easeOut" }}
                                        src={product.image}
                                        alt={product.name}
                                        className="w-full h-full object-cover drop-shadow-2xl"
                                    />

                                    {/* Shine sweep on hover */}
                                    <div className="
                    absolute inset-0 pointer-events-none 
                    bg-gradient-to-r from-transparent via-white/30 to-transparent 
                    -skew-x-12 -translate-x-full group-hover:translate-x-full 
                    transition-transform duration-1000 ease-out
                    opacity-0 group-hover:opacity-80 mix-blend-overlay
                  "/>

                                    {/* Floating price badge */}
                                    <div className="
                    absolute top-4 left-4 md:top-6 md:left-6
                    bg-white/90 backdrop-blur-md px-5 py-2.5 rounded-full
                    font-black text-xl md:text-2xl text-stone-900 shadow-xl
                    border border-white/70 transform -rotate-3
                    group-hover:rotate-0 group-hover:scale-110 group-hover:shadow-orange-400/40
                    transition-all duration-400
                  ">
                                        {product.price}
                                    </div>

                                    {/* Get Now button – bigger & pulsing */}
                                    <a
                                        href={`https://wa.me/${whatsappNumber}?text=Hi!%20I%20want%20to%20order%20${encodeURIComponent(product.name)}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={`
                      absolute bottom-5 right-5 md:bottom-7 md:right-7
                      flex items-center gap-3 px-6 py-4 md:px-8 md:py-5 rounded-3xl
                      bg-white/95 backdrop-blur-lg shadow-2xl
                      text-stone-900 font-bold text-base md:text-lg
                      opacity-0 translate-y-8 group-hover:opacity-100 group-hover:translate-y-0
                      transition-all duration-500 ease-out
                      hover:bg-gradient-to-r hover:from-${product.accent} hover:to-${product.accent.replace('600', '700')} hover:text-white
                      border border-white/60 hover:border-transparent
                      hover:shadow-xl hover:shadow-${product.accent}/40
                      active:scale-95 animate-pulse-slow
                    `}
                                    >
                                        Get Now
                                        <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                                        </svg>
                                    </a>
                                </div>
                            </div>
                            <div className="mt-6 px-3">
                                <div className="flex justify-between items-center">
                                    <h3 className={`
                    text-xl md:text-2xl lg:text-3xl font-black text-grey-900 tracking-tight
                    group-hover:text-${product.accent} transition-colors duration-400
                  `}>
                                        {product.name}
                                    </h3>
                                    <div className={`text-${product.accent} text-2xl md:text-3xl font-bold`}>
                                        ★★★★★
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Mobile CTA */}
                <div className="mt-12 md:mt-16 text-center sm:hidden">
                    <a
                        href={`https://wa.me/${whatsappNumber}?text=Hello!%20I'm%20interested%20in%20Ammie%20Krispy%20Crunch`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-3 px-10 py-5 rounded-full bg-gradient-to-r from-stone-900 to-stone-800 text-white font-bold text-xl shadow-2xl shadow-stone-900/30 hover:from-orange-600 hover:to-amber-600 transition-all active:scale-95"
                    >
                        Order on WhatsApp
                        <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.198-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.074-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.816 11.816 0 0020.885 2.086z" />
                        </svg>
                    </a>
                </div>
            </div>

            {/* Add to your global CSS or tailwind config */}

        </section>
    )
}

export default ProductSection