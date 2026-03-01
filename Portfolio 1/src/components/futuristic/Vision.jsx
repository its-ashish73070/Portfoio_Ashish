import React from 'react';
import { motion } from 'framer-motion';
import { Target, Zap, Rocket } from 'lucide-react';

const FuturisticVision = () => {
    return (
        <section className="py-24 relative overflow-hidden">
            <div className="container mx-auto px-6 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="relative p-16 rounded-[60px] bg-gradient-to-br from-cyan-900/10 to-purple-900/10 border border-white/5 backdrop-blur-3xl overflow-hidden"
                >
                    {/* Decorative ring */}
                    <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 rounded-full border border-cyan-500/20 animate-spin-slow"></div>

                    <div className="relative z-10">
                        <h2 className="text-cyan-400 font-bold mb-6 flex items-center justify-center gap-3">
                            <Zap size={24} className="animate-pulse" /> MY MISSION
                        </h2>
                        <h3 className="text-4xl md:text-6xl font-black mb-8 text-white max-w-4xl mx-auto italic tracking-tight">
                            "To master AI-driven development and build secure, scalable, and impactful systems that solve real-world problems."
                        </h3>

                        <motion.div
                            whileHover={{ scale: 1.1 }}
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-cyan-500/20 border border-cyan-500/50 text-cyan-400 font-bold"
                        >
                            <Rocket size={18} /> THE FUTURE IS INTELLIGENT
                        </motion.div>
                    </div>

                    <div className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-purple-500/10 blur-[80px]"></div>
                </motion.div>
            </div>
        </section>
    );
};

export default FuturisticVision;
