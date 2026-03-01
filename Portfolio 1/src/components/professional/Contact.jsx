import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Linkedin, Instagram, Phone } from 'lucide-react';

const ContactItem = ({ icon: Icon, label, value, href }) => (
    <motion.a
        href={href}
        whileHover={{ y: -5 }}
        className="bg-white p-8 rounded-2xl border border-[#e2e8f0] hover:border-[#0a66c2] transition-all duration-300 flex flex-col items-center text-center group shadow-sm hover:shadow-xl hover:shadow-blue-500/5"
    >
        <div className="w-16 h-16 rounded-2xl bg-[#f1f5f9] text-[#0a66c2] group-hover:bg-[#0a66c2] group-hover:text-white transition-all flex items-center justify-center mb-6">
            <Icon size={32} />
        </div>
        <span className="text-[#64748b] font-bold text-[10px] uppercase tracking-widest mb-2">{label}</span>
        <span className="text-xl font-black text-[#1d293b] group-hover:text-[#0a66c2] transition-colors">{value}</span>
    </motion.a>
);

const ProfessionalContact = () => {
    return (
        <section className="py-24 bg-white relative overflow-hidden">
            <div className="container mx-auto px-6 max-w-5xl">
                <div className="text-center mb-24">
                    <span className="text-[#0a66c2] font-bold uppercase tracking-widest text-sm mb-4 block underline underline-offset-8">Get In Touch</span>
                    <h2 className="text-5xl md:text-6xl font-black text-[#111827] mb-8">Professional Contact</h2>
                    <p className="text-xl text-[#64748b] max-w-2xl mx-auto leading-relaxed">
                        Open for collaborations, internships, and networking opportunities in AI and Web Development.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    <ContactItem icon={Mail} label="Email Address" value="ashishgupta73070@gmail.com" href="mailto:ashishgupta73070@gmail.com" />
                    <ContactItem icon={Linkedin} label="Professional Profile" value="LinkedIn" href="https://www.linkedin.com/in/ashish-gupta-228598374" />
                    <ContactItem icon={Instagram} label="Social Feed" value="@ashish61779" href="https://instagram.com/ashish61779" />
                    <ContactItem icon={Phone} label="Direct Line" value="+91 730XXXXXXX" href="tel:+917300000000" />
                </div>
            </div>
        </section>
    );
};

export default ProfessionalContact;
