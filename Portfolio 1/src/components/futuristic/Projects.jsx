import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Cpu, Shield, ExternalLink, Github } from 'lucide-react';

const ProjectCard = ({ title, desc, icon: Icon, color, index }) => (
    <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        whileHover={{ y: -15 }}
        className="group relative h-96 rounded-[40px] overflow-hidden bg-black/40 border border-white/10 hover:border-cyan-500/30 transition-all duration-500 p-8 flex flex-col justify-end"
    >
        {/* Animated background glow */}
        <div className={`absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 rounded-full bg-${color}-500/10 blur-[100px] group-hover:bg-${color}-500/20 transition-all duration-500`}></div>

        <div className="absolute top-8 left-8 p-4 rounded-3xl bg-white/5 border border-white/5 group-hover:rotate-12 transition-all">
            <Icon size={40} className={`text-${color}-400 group-hover:scale-110 transition-transform`} />
        </div>

        <div className="relative z-10 transition-all transform group-hover:-translate-y-2">
            <div className="flex items-center gap-2 mb-4">
                <span className={`px-4 py-1 rounded-full text-[10px] font-bold tracking-widest bg-${color}-500/20 text-${color}-400 border border-${color}-400/20 uppercase`}>In Progress</span>
                <span className="text-gray-500 text-[10px] font-mono">0{index + 1}</span>
            </div>
            <h3 className="text-3xl font-black mb-4 text-white group-hover:text-cyan-400 transition-colors uppercase italic tracking-tight">{title}</h3>
            <p className="text-gray-400 mb-8 max-w-sm line-clamp-3 font-light text-lg">{desc}</p>

            <div className="flex gap-4 opacity-10 group-hover:opacity-100 transition-opacity">
                <motion.button whileHover={{ y: -2 }} className="p-3 rounded-2xl bg-white/5 border border-white/10 text-white hover:text-cyan-400"><Github size={20} /></motion.button>
                <motion.button whileHover={{ y: -2 }} className="p-3 rounded-2xl bg-white/5 border border-white/10 text-white hover:text-cyan-400"><ExternalLink size={20} /></motion.button>
            </div>
        </div>
    </motion.div>
);

const FuturisticProjects = () => {
    const projects = [
        {
            title: "AI-Based System",
            desc: "An intelligent analysis platform designed to leverage neural network models for predictive data processing and automated insight generation.",
            icon: Cpu,
            color: "cyan"
        },
        {
            title: "Full Stack Web App",
            desc: "A scalable, end-to-end web application built with modern frameworks, focusing on real-time data flow and responsive interactive user experiences.",
            icon: Code2,
            color: "purple"
        },
        {
            title: "Secure Backend ARCH",
            desc: "Robust architectural design focused on high security, encrypted data pipelines, and scalable microservices infrastructure for modern digital solutions.",
            icon: Shield,
            color: "blue"
        }
    ];

    return (
        <section className="py-24 relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
                    <div>
                        <h2 className="text-purple-400 font-mono text-sm tracking-widest mb-4">PORTFOLIO // LABS</h2>
                        <h3 className="text-6xl font-black text-white uppercase italic tracking-tighter">My Work</h3>
                    </div>
                    <p className="text-gray-500 max-w-md text-right text-lg font-light leading-relaxed">
                        Developing the next generation of intelligent systems, one module at a time.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-10">
                    {projects.map((p, i) => (
                        <ProjectCard key={i} index={i} {...p} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FuturisticProjects;
