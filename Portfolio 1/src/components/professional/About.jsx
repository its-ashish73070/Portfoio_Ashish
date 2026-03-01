import React from 'react';
import { motion } from 'framer-motion';

const ProfessionalAbout = () => {
    return (
        <section className="py-20 bg-[#f8fafc]">
            <div className="container mx-auto px-6 max-w-5xl">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="bg-white p-12 rounded-3xl border border-[#e2e8f0] shadow-sm relative overflow-hidden group"
                >
                    <div className="absolute top-0 left-0 w-2 h-full bg-[#0a66c2] group-hover:w-4 transition-all duration-300"></div>
                    <div className="pl-6">
                        <h2 className="text-3xl md:text-4xl font-bold text-[#111827] mb-8 relative inline-block">
                            About Me
                            <span className="absolute -bottom-2 left-0 w-12 h-1 bg-[#0a66c2]"></span>
                        </h2>
                        <p className="text-xl text-[#374151] font-medium max-w-4xl leading-relaxed mb-4">
                            "I am currently pursuing B.Tech in Information Technology at Army Institute of Technology, Pune. I am focused on strengthening my development skills in frontend, backend, and databases while exploring AI-driven technologies."
                        </p>
                        <p className="text-lg text-[#4b5563] leading-relaxed">
                            As a student, I am dedicated to bridging the gap between academic theory and practical application. My current focus is building user-centric web applications and learning the architectural intricacies of secure large-scale systems.
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default ProfessionalAbout;
