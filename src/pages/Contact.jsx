import React, { useState } from 'react';
import { motion } from 'framer-motion';

const ContactSection = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: '',
    });

    const whatsappNumber = '234800278624'; // ← REPLACE with your real number (international format, digits only)

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const { name, email, message } = formData;

        const text =
            `Hello! 👋\n\n` +
            `Name: ${name.trim() || '—'}\n` +
            (email.trim() ? `Email: ${email.trim()}\n` : '') +
            `\nMessage:\n${message.trim() || 'I’d like to get in touch about Ammie Krispy Crunch'}`;

        const encodedText = encodeURIComponent(text);
        const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedText}`;
        window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    };

    return (
        <section className="py-16 sm:py-20 bg-white" id="contact">
            <div className="w-full max-w-none px-0 sm:px-6 lg:px-8">
                <div className="
          mx-auto max-w-5xl 
          bg-amber-50 rounded-none sm:rounded-[3rem] 
          overflow-hidden shadow-xl border-0 sm:border-4 border-white 
          flex flex-col md:flex-row
        ">

                    {/* LEFT SIDE: Contact Info – full width on mobile */}
                    <div className="
            bg-stone-900 p-8 sm:p-10 md:p-16 text-white 
            flex flex-col justify-between
            md:w-2/5
          ">
                        <div>
                            <h2 className="text-4xl sm:text-5xl font-black italic mb-6 leading-tight" style={{ fontFamily: "'Syne', sans-serif" }}>
                                LET'S <br className="sm:hidden" /><span className="text-orange-500">TALK SHOP</span>
                            </h2>
                            <p className="text-stone-400 mb-8 sm:mb-10 font-medium text-base sm:text-lg">
                                Want to stock our snacks in your store? Or just have a question about the crunch?
                            </p>

                            <div className="space-y-6 sm:space-y-8">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-stone-800 rounded-2xl flex items-center justify-center text-xl flex-shrink-0">📍</div>
                                    <div>
                                        <p className="text-xs uppercase tracking-widest text-orange-500 font-black">Location</p>
                                        <p className="font-bold text-base sm:text-lg">Ogbomoso, Nigeria</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-stone-800 rounded-2xl flex items-center justify-center text-xl flex-shrink-0">📞</div>
                                    <div>
                                        <p className="text-xs uppercase tracking-widest text-orange-500 font-black">WhatsApp</p>
                                        <p className="font-bold text-base sm:text-lg">+234 8109531430</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-10 pt-6 sm:pt-8 border-t border-stone-800">
                            <p className="text-sm text-stone-500 italic">"Satisfying cravings one bit at a time."</p>
                        </div>
                    </div>


                    <div className="p-8 sm:p-10 md:p-16 md:w-3/5">
                        <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8">
                            <div className="grid grid-cols-1 gap-6">
                                <div>
                                    <label className="block text-sm font-black text-stone-900 uppercase tracking-widest mb-2">Name *</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="Ammie"
                                        required
                                        className="w-full bg-white border-2 border-stone-200 rounded-2xl px-5 sm:px-6 py-4 sm:py-5 text-base focus:border-orange-500 outline-none transition-all font-medium"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-black text-stone-900 uppercase tracking-widest mb-2">Email</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="hello@crunch.com"
                                        className="w-full bg-white border-2 border-stone-200 rounded-2xl px-5 sm:px-6 py-4 sm:py-5 text-base focus:border-orange-500 outline-none transition-all font-medium"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-black text-stone-900 uppercase tracking-widest mb-2">Message *</label>
                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    rows="5"
                                    placeholder="I need three ..."
                                    required
                                    className="w-full bg-white border-2 border-stone-200 rounded-2xl px-5 sm:px-6 py-4 sm:py-5 text-base focus:border-orange-500 outline-none transition-all font-medium min-h-[140px] sm:min-h-[160px]"
                                ></textarea>
                            </div>

                            <motion.button
                                type="submit"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className="
                  w-full bg-orange-500 text-white py-5 sm:py-6 rounded-2xl 
                  font-black text-lg sm:text-xl shadow-lg shadow-orange-200 
                  hover:bg-orange-600 transition-colors flex items-center justify-center gap-3
                "
                            >
                                Send on WhatsApp
                                <svg className="w-6 h-6 sm:w-7 sm:h-7" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.198-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.074-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.816 11.816 0 0020.885 2.086z" />
                                </svg>
                            </motion.button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContactSection;