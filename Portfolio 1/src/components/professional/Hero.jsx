import React from 'react';
import { motion } from 'framer-motion';
import { Linkedin, FileText, ChevronRight } from 'lucide-react';

const ProfessionalHero = () => {
    return (
        <section className="min-h-[80vh] flex flex-col items-center justify-center bg-white pt-32 pb-20">
            <div className="container mx-auto px-6 max-w-5xl">
                <div className="grid md:grid-cols-12 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        className="md:col-span-8"
                    >
                        <h1 className="text-5xl md:text-7xl font-extrabold text-[#111827] mb-6 leading-[1.1]">
                            Ashish Gupta
                        </h1>
                        <h2 className="text-2xl md:text-3xl font-semibold text-[#0a66c2] mb-8">
                            B.Tech IT Student | Full Stack Developer
                        </h2>
                        <p className="text-xl text-[#4b5563] mb-12 max-w-2xl leading-relaxed">
                            "Passionate about web development, secure systems, and emerging AI technologies."
                        </p>

                        <div className="flex flex-wrap gap-4">
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                className="px-8 py-4 bg-[#0a66c2] text-white font-bold rounded-lg shadow-md hover:bg-[#004182] transition-colors flex items-center gap-2"
                            >
                                <FileText size={20} /> View Resume
                            </motion.button>
                            <motion.a
                                href="https://www.linkedin.com/in/ashish-gupta-228598374"
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ scale: 1.05 }}
                                className="px-8 py-4 bg-white border-2 border-[#0a66c2] text-[#0a66c2] font-bold rounded-lg flex items-center gap-2 hover:bg-blue-50 transition-colors"
                            >
                                <Linkedin size={20} /> Connect on LinkedIn
                            </motion.a>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="md:col-span-4 flex justify-center"
                    >
                        <div className="relative">
                            <div className="w-64 h-64 md:w-80 md:h-80 rounded-full border-[10px] border-blue-50 bg-[#e5eef9] flex items-center justify-center overflow-hidden shadow-xl">
                                <span className="text-8xl font-black text-[#0a66c2] select-none">AG</span>
                            </div>
                            <div className="absolute -bottom-4 -right-4 bg-white p-6 rounded-2xl shadow-2xl border border-gray-100 flex flex-col items-center">
                                <span className="text-3xl font-bold text-[#0a66c2]">2028</span>
                                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest text-center mt-1">Batch <br />AIT PUNE</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default ProfessionalHero;
