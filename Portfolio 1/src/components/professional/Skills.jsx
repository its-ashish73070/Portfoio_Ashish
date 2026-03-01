import React from 'react';
import { motion } from 'framer-motion';

const SkillItem = ({ category, list, icon: Icon }) => (
    <motion.div
        whileHover={{ y: -5 }}
        className="bg-white p-10 rounded-3xl border border-[#e2e8f0] hover:border-[#0a66c2] hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300"
    >
        <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-1 bg-[#0a66c2] rounded-full"></div>
            <h3 className="text-2xl font-bold text-[#111827] uppercase tracking-wider">{category}</h3>
        </div>

        <div className="flex flex-wrap gap-4">
            {list.map((skill, index) => (
                <span key={index} className="px-5 py-3 bg-[#f1f5f9] text-[#475569] font-bold rounded-xl text-sm border border-[#f1f5f9] hover:bg-white hover:border-[#0a66c2] hover:text-[#0a66c2] transition-colors cursor-default">
                    {skill}
                </span>
            ))}
        </div>
    </motion.div>
);

const ProfessionalSkills = () => {
    const skillCategories = [
        {
            category: "Frontend",
            list: ["HTML", "CSS", "JavaScript", "React.js (Basic)"]
        },
        {
            category: "Backend",
            list: ["Node.js", "Express.js", "C++ (Basic)"]
        },
        {
            category: "Database & Others",
            list: ["NoSQL (Moderate)", "UI/UX (Moderate)", "Secure Systems"]
        }
    ];

    return (
        <section className="py-24 bg-white relative overflow-hidden">
            <div className="container mx-auto px-6 max-w-5xl">
                <div className="mb-20">
                    <span className="text-[#0a66c2] font-bold uppercase tracking-widest text-sm mb-4 block">Skills & Expertise</span>
                    <h2 className="text-4xl md:text-5xl font-black text-[#111827] mb-8">Technical Proficiency</h2>
                </div>

                <div className="grid md:grid-cols-1 gap-10">
                    {skillCategories.map((cat, idx) => (
                        <SkillItem key={idx} {...cat} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProfessionalSkills;
