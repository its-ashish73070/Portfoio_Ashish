import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Linkedin, Instagram, Phone, Send, Terminal } from 'lucide-react';

const ContactItem = ({ icon: Icon, label, value, href, delay }) => (
    <motion.a
        href={href}
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ delay }}
        whileHover={{ x: 10 }}
        className="flex items-center gap-6 p-6 rounded-[24px] bg-white/5 border border-white/5 hover:border-cyan-500/30 transition-all group"
    >
        <div className="p-4 rounded-2xl bg-cyan-500/10 text-cyan-400 group-hover:bg-cyan-500/20 group-hover:scale-110 transition-all">
            <Icon size={24} />
        </div>
        <div>
            <span className="text-[10px] font-bold tracking-widest text-gray-500 uppercase block mb-1">{label}</span>
            <span className="text-lg font-medium text-white group-hover:text-cyan-400 transition-colors">{value}</span>
        </div>
    </motion.a>
);

const FuturisticContact = () => {
    return (
        <section className="py-24 relative overflow-hidden bg-gradient-to-t from-black to-transparent">
            <div className="container mx-auto px-6">
                <div className="text-center mb-24">
                    <h2 className="text-cyan-400 font-mono text-sm tracking-widest mb-4">CONNECT // NODE</h2>
                    <h3 className="text-6xl font-black text-white italic tracking-tight italic">Initiate Contact</h3>
                </div>

                <div className="grid lg:grid-cols-2 gap-20">
                    <div className="space-y-6">
                        <ContactItem icon={Mail} label="Email Address" value="ashishgupta73070@gmail.com" href="mailto:ashishgupta73070@gmail.com" delay={0.1} />
                        <ContactItem icon={Linkedin} label="Professional Web" value="LinkedIn Profile" href="https://www.linkedin.com/in/ashish-gupta-228598374" delay={0.2} />
                        <ContactItem icon={Instagram} label="Social Feed" value="@ashish61779" href="https://instagram.com/ashish61779" delay={0.3} />
                        <ContactItem icon={Phone} label="Direct Line" value="+91 730XXXXXXX" href="tel:+917300000000" delay={0.4} />
                    </div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                        className="p-10 rounded-[40px] bg-white/5 backdrop-blur-3xl border border-white/10 relative overflow-hidden group shadow-[0_20px_50px_rgba(0,0,0,0.3)] shadow-cyan-500/5 hover:shadow-cyan-500/10 transition-shadow"
                    >
                        <div className="flex items-center gap-3 mb-8 pb-4 border-b border-white/5">
                            <Terminal size={18} className="text-cyan-400" />
                            <span className="text-sm font-mono text-cyan-400 font-bold tracking-widest">SEND_PACKET.EXE</span>
                        </div>

                        <form className="space-y-6">
                            <div>
                                <label className="text-[10px] font-bold tracking-widest text-gray-500 uppercase block mb-2 px-1">Source Name</label>
                                <input className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-cyan-500/50 transition-colors placeholder:text-gray-700" placeholder="IDENTIFY YOURSELF" />
                            </div>
                            <div>
                                <label className="text-[10px] font-bold tracking-widest text-gray-500 uppercase block mb-2 px-1">Inquiry Data</label>
                                <textarea rows="4" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-cyan-500/50 transition-colors placeholder:text-gray-700 resize-none" placeholder="ENTER MESSAGE PAYLOAD..."></textarea>
                            </div>

                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className="w-full py-5 bg-gradient-to-r from-cyan-500 to-purple-600 text-black font-black uppercase tracking-widest rounded-3xl flex items-center justify-center gap-3 shadow-[0_10px_30px_rgba(0,229,255,0.2)] hover:shadow-cyan-500/40 transition-shadow"
                            >
                                Transmit Message <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                            </motion.button>
                        </form>

                        <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-400/5 rounded-full blur-3xl group-hover:bg-cyan-400/10 transition-colors"></div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default FuturisticContact;
