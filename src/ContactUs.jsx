import { motion } from 'framer-motion';
import { Mail, Phone, Users } from 'lucide-react';

export default function ContactUs() {
    const team = [
        { name: 'Aryan Bindage', role: 'Team Lead', phone: '9373747707' },
        { name: 'Piyush Divase', role: 'Front End / Back End', phone: '9226793292' },
        { name: 'Amruta Patil', role: 'Team Member' },
        { name: 'Prerana Munde', role: 'Team Member' },
        { name: 'Atharva Patil', role: 'Team Member' },
        { name: 'Vinit Kavathekar', role: 'Team Member' },
        { name: 'Aftab Tamhankar', role: 'Team Member' },
        { name: 'Aaradhya Gharge (ENTC FY Btech)', role: 'HARDWARE Assistance' },
        { name: 'Kush Pisal (ENTC FY Btech)', role: 'HARDWARE Assistance' },
    ];

    return (
        <div className="p-6 max-w-5xl mx-auto space-y-12">
            <div className="text-center mb-12">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brand-orange/30 bg-brand-orange/10 text-brand-orange text-sm mb-6">
                    <Users size={16} /> Get In Touch
                </div>
                <h2 className="text-4xl md:text-5xl font-black mb-6">
                    Contact <span className="gradient-text">Us</span>
                </h2>
                <p className="text-text-muted text-lg max-w-2xl mx-auto leading-relaxed">
                    Meet the team behind LINGUA GLOVE. We are students from DY Patil College of Engineering & Technology, working to bridge communication gaps through technology.
                </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {team.map((member, idx) => (
                    <div key={idx} className="glass-card p-6 flex flex-col items-center text-center hover:-translate-y-2 transition-transform duration-300">
                        <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center text-brand-blue mb-4">
                            <Users size={32} />
                        </div>
                        <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                        <p className="text-brand-orange text-sm mb-4 font-medium">{member.role}</p>

                        {member.phone && (
                            <a href={`tel:${member.phone}`} className="flex items-center gap-2 text-text-muted hover:text-brand-blue transition-colors mt-auto">
                                <Phone size={14} /> {member.phone}
                            </a>
                        )}
                    </div>
                ))}
            </div>

            <div className="glass-card p-8 mt-12 text-center border-brand-orange/20 relative overflow-hidden">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-brand-orange/10 rounded-full blur-[80px] pointer-events-none" />
                <h3 className="text-2xl font-black mb-4 relative z-10">Have a Question?</h3>
                <p className="text-text-muted mb-6 relative z-10">We would love to hear from you. Feel free to reach out to our team leads for inquiries or feedback.</p>
                <div className="flex justify-center gap-4 relative z-10">
                    <a href="tel:9373747707" className="btn-primary flex items-center gap-2">
                        <Phone size={18} /> Call Us
                    </a>
                </div>
            </div>
        </div>
    );
}
