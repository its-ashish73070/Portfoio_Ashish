import React from 'react';
import { motion } from 'framer-motion';
import { Typewriter } from 'react-simple-typewriter';
import { Download, Terminal, Mail, ChevronRight } from 'lucide-react';

const FuturisticHero = () => {
    return (
        <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
            <div className="container mx-auto px-6 z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-cyan-400 font-mono tracking-widest text-lg mb-4 uppercase">Greetings, World</h2>
                    <h1 className="text-7xl md:text-9xl font-black mb-6 tracking-tight">
                        I'M <span className="gradient-text">ASHISH</span>
                    </h1>

                    <div className="text-2xl md:text-3xl font-light text-gray-300 mb-8 h-12">
                        <span className="text-cyan-400 font-mono">&gt; </span>
                        <Typewriter
                            words={['Future AI Engineer', 'Full Stack Developer', 'AI Explorer', 'Secure Systems Enthusiast']}
                            loop={0}
                            cursor
                            cursorStyle='_'
                            typeSpeed={70}
                            deleteSpeed={50}
                            delaySpeed={1500}
                        />
                    </div>

                    <p className="max-w-2xl mx-auto text-gray-400 text-lg mb-12 leading-relaxed">
                        "Engineering Intelligent Systems. Building Secure Digital Experiences. Innovating with AI."
                    </p>

                    <div className="flex flex-wrap items-center justify-center gap-6">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-8 py-4 bg-cyan-500 text-black font-bold rounded-full shadow-[0_0_20px_rgba(0,229,255,0.4)] flex items-center gap-2"
                        >
                            Explore My Work <ChevronRight size={20} />
                        </motion.button>

                        <motion.button
                            whileHover={{ scale: 1.05, backgroundColor: 'rgba(0, 229, 255, 0.1)' }}
                            whileTap={{ scale: 0.95 }}
                            className="px-8 py-4 border border-cyan-500/50 text-cyan-400 font-bold rounded-full backdrop-blur-md flex items-center gap-2"
                        >
                            Connect With Me <Mail size={20} />
                        </motion.button>

                        <motion.button
                            whileHover={{ scale: 1.05, y: -2 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-8 py-4 bg-transparent border border-white/20 text-white font-bold rounded-full flex items-center gap-2 hover:bg-white/5 transition-colors"
                        >
                            Download Resume <Download size={20} />
                        </motion.button>
                    </div>
                </motion.div>
            </div>

            {/* Decorative elements */}
            <div className="absolute top-1/4 left-10 w-64 h-64 bg-cyan-500/10 rounded-full blur-[100px] -z-1" />
            <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-[120px] -z-1" />
        </section>
    );
};

export default FuturisticHero;
