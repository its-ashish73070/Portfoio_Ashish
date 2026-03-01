import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

const ProjectItem = ({ title, status, index }) => (
    <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        className="bg-white p-12 rounded-3xl border border-[#e2e8f0] hover:border-[#0a66c2] transition-colors relative overflow-hidden group shadow-sm hover:shadow-xl hover:shadow-blue-500/5"
    >
        <div className="absolute top-0 right-0 w-24 h-24 bg-blue-50 group-hover:bg-[#0a66c2]/10 rounded-bl-[60px] transition-colors flex items-center justify-center">
            <span className="text-xl font-bold text-[#0a66c2]">0{index + 1}</span>
        </div>

        <div className="flex items-center gap-2 mb-4">
            <div className="w-4 h-4 rounded-full bg-blue-400 group-hover:animate-pulse"></div>
            <span className="text-[12px] font-black text-gray-500 uppercase tracking-widest">{status}</span>
        </div>

        <h3 className="text-3xl font-black text-[#111827] mb-6">{title}</h3>
        <p className="text-lg text-[#4b5563] mb-8 leading-relaxed max-w-2xl">
            A foundational project exploring {title.toLowerCase()}, utilizing modern technology stacks to solve core challenges in current digital ecosystems.
        </p>

        <div className="flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity">
            <button className="flex items-center gap-2 px-6 py-3 rounded-xl bg-[#f1f5f9] text-[#0a66c2] font-bold text-sm hover:bg-[#0a66c2] hover:text-white transition-all">
                <Github size={18} /> Source Code
            </button>
            <button className="flex items-center gap-2 px-6 py-3 rounded-xl bg-[#f1f5f9] text-[#0a66c2] font-bold text-sm hover:bg-[#0a66c2] hover:text-white transition-all">
                <ExternalLink size={18} /> External Link
            </button>
        </div>
    </motion.div>
);

const ProfessionalProjects = () => {
    const projects = [
        { title: "Full Stack Web App", status: "Coming Soon" },
        { title: "AI Exploration Project", status: "Coming Soon" },
    ];

    return (
        <section className="py-24 bg-[#f8fafc]">
            <div className="container mx-auto px-6 max-w-5xl">
                <div className="mb-20">
                    <h2 className="text-4xl md:text-5xl font-black text-[#111827] mb-4">Core Portfolio</h2>
                    <p className="text-lg text-[#64748b] max-w-2xl leading-relaxed">
                        A showcase of academic and personal development projects focusing on scalable solutions and innovative AI applications.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-10">
                    {projects.map((p, i) => (
                        <ProjectItem key={i} index={i} {...p} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProfessionalProjects;
