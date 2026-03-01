import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Server, Database, Monitor, Braces } from 'lucide-react';

const SkillCard = ({ title, icon: Icon, skills, color }) => (
    <motion.div
        whileHover={{ y: -10, scale: 1.02 }}
        className="relative group p-8 rounded-[30px] bg-white/5 border border-white/10 hover:border-white/20 transition-all duration-300 backdrop-blur-md"
    >
        <div className={`p-4 rounded-2xl bg-${color}-500/10 mb-6 w-fit group-hover:bg-${color}-500/20 transition-colors shadow-inner`}>
            <Icon size={32} className={`text-${color}-400 group-hover:scale-110 transition-transform`} />
        </div>

        <h3 className="text-2xl font-bold mb-6 text-white group-hover:text-cyan-400 transition-colors">{title}</h3>

        <div className="space-y-6">
            {skills.map((skill, index) => (
                <div key={index}>
                    <div className="flex justify-between items-center mb-2">
                        <span className="text-gray-400 font-medium group-hover:text-white transition-colors uppercase tracking-wider text-xs">
                            {skill.name}
                        </span>
                        <span className="text-cyan-400 font-mono text-xs">{skill.percent}%</span>
                    </div>
                    <div className="h-[6px] w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
                        <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.percent}%` }}
                            transition={{ duration: 1.5, ease: "easeOut" }}
                            className={`h-full bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full shadow-[0_0_10px_rgba(0,229,255,0.4)]`}
                        />
                    </div>
                </div>
            ))}
        </div>

        <div className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-cyan-400 border border-black group-hover:scale-150 transition-transform"></div>
    </motion.div>
);

const FuturisticSkills = () => {
    const skillCategories = [
        {
            title: "Frontend",
            icon: Monitor,
            color: "cyan",
            skills: [
                { name: "HTML & CSS", percent: 85 },
                { name: "JavaScript (ES6+)", percent: 75 },
                { name: "React.js (Basic)", percent: 50 },
            ]
        },
        {
            title: "Backend & Systems",
            icon: Server,
            color: "purple",
            skills: [
                { name: "Node.js", percent: 60 },
                { name: "Express.js", percent: 55 },
                { name: "C++ (Basic)", percent: 45 },
            ]
        },
        {
            title: "Database & Logic",
            icon: Database,
            color: "blue",
            skills: [
                { name: "NoSQL (Moderate)", percent: 65 },
                { name: "Logic & DSA", percent: 50 },
                { name: "UI/UX (Moderate)", percent: 60 },
            ]
        }
    ];

    return (
        <section className="py-24 relative overflow-hidden bg-gradient-to-b from-black to-transparent">
            <div className="container mx-auto px-6">
                <div className="text-center mb-20 animate-pulse-slow">
                    <h2 className="text-cyan-400 font-mono text-sm tracking-widest mb-4">SKILLS // MATRIX</h2>
                    <h3 className="text-6xl font-black text-white italic tracking-tight">Tech Stack</h3>
                </div>

                <div className="grid md:grid-cols-3 gap-10">
                    {skillCategories.map((cat, idx) => (
                        <SkillCard key={idx} {...cat} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FuturisticSkills;
