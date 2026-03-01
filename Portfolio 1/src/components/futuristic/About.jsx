import React from 'react';
import { motion } from 'framer-motion';
import { User, Cpu, Shield, Globe } from 'lucide-react';

const FuturisticAbout = () => {
    return (
        <section className="py-24 relative overflow-hidden">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="grid md:grid-cols-2 gap-16 items-center bg-black/40 backdrop-blur-xl border border-white/10 rounded-[40px] p-12 shadow-[0_30px_60px_rgba(0,0,0,0.5)]"
                >
                    <div className="relative group">
                        <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-3xl blur opacity-25 group-hover:opacity-60 transition duration-1000 group-hover:duration-200"></div>
                        <div className="relative aspect-square overflow-hidden rounded-3xl bg-black border border-white/5 flex items-center justify-center">
                            {/* Visual placeholder for portrait */}
                            <Cpu size={120} className="text-cyan-500/30 absolute" />
                            <div className="z-10 text-center px-8">
                                <span className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent italic tracking-tighter">AG</span>
                            </div>
                        </div>
                    </div>

                    <div>
                        <h2 className="text-sm font-bold tracking-widest text-cyan-400 mb-2 flex items-center gap-2">
                            <User size={16} /> 01 // PROFILE
                        </h2>
                        <h3 className="text-5xl font-black mb-6 text-white leading-tight">Visionary <br />Developer</h3>

                        <p className="text-gray-400 text-xl font-light mb-8 leading-relaxed">
                            "I am a B.Tech Information Technology student at Army Institute of Technology, Pune, driven by a deep passion for Artificial Intelligence, secure systems, and immersive web technologies. My goal is to build intelligent and scalable digital solutions that create real-world impact."
                        </p>

                        <div className="grid grid-cols-2 gap-6">
                            <div className="p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-cyan-500/30 transition-all group">
                                <h4 className="text-cyan-400 text-sm font-bold mb-1 uppercase">Education</h4>
                                <p className="text-gray-200 text-sm">B.Tech IT - 1st Year</p>
                                <p className="text-gray-500 text-xs">AIT, Pune</p>
                            </div>
                            <div className="p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-purple-500/30 transition-all group">
                                <h4 className="text-purple-400 text-sm font-bold mb-1 uppercase">Focus</h4>
                                <p className="text-gray-200 text-sm">AI & Security</p>
                                <p className="text-gray-500 text-xs">Self-driven learning</p>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default FuturisticAbout;
