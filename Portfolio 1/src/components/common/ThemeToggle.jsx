import React from 'react';
import { Sun, Moon, Sparkles, Briefcase } from 'lucide-react';
import { motion } from 'framer-motion';

const ThemeToggle = ({ theme, setTheme }) => {
    const isFuturistic = theme === 'futuristic';

    return (
        <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="fixed top-6 right-8 z-[100] flex items-center gap-4 bg-black/30 backdrop-blur-md p-2 rounded-full border border-white/10 shadow-xl"
        >
            <button
                onClick={() => setTheme('futuristic')}
                className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300 ${isFuturistic
                        ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/50 shadow-[0_0_15px_rgba(0,229,255,0.3)]'
                        : 'text-gray-400 hover:text-white'
                    }`}
            >
                <Sparkles size={18} className={isFuturistic ? 'animate-pulse' : ''} />
                <span className="text-sm font-medium">Futuristic</span>
            </button>

            <button
                onClick={() => setTheme('professional')}
                className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300 ${!isFuturistic
                        ? 'bg-blue-600 text-white border border-blue-400 shadow-lg'
                        : 'text-gray-400 hover:text-white'
                    }`}
            >
                <Briefcase size={18} />
                <span className="text-sm font-medium">Professional</span>
            </button>
        </motion.div>
    );
};

export default ThemeToggle;
