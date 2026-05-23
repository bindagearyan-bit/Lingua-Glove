import { motion } from 'framer-motion';
import { Mail, Github, Users, HelpCircle, Heart, Zap } from 'lucide-react';

export default function About() {
    return (
        <div className="p-6 max-w-4xl mx-auto space-y-12">
            <div className="text-center">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brand-blue/30 bg-brand-blue/10 text-brand-blue text-sm mb-6">
                    <HelpCircle size={16} /> Get to know us
                </div>
                <h2 className="text-4xl md:text-5xl font-black mb-6">
                    About <span className="gradient-text">LINGUA GLOVE</span>
                </h2>
                <p className="text-text-muted text-lg max-w-2xl mx-auto leading-relaxed mb-6">
                    LINGUA GLOVE was built to bridge the communication gap. Our hardware sign-to-speech project features real-time inference on edge devices (ESP32) allowing low latency translation without absolute dependency on a camera.
                </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
                <div className="glass-card p-8 hover:-translate-y-2 transition-transform duration-300">
                    <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-brand-orange mb-6">
                        <Heart size={24} />
                    </div>
                    <h3 className="text-xl font-bold mb-4">Our Mission</h3>
                    <p className="text-text-muted mb-4">
                        We aim to break down barriers between the deaf/mute community and the rest of the world. Sign language is rich and expressive, and our technology helps translate it natively and seamlessly.
                    </p>
                    <p className="text-text-muted">
                        We believe that technology should be accessible to everyone, everywhere. By utilizing edge computing, we bypass the need for internet connectivity, making LINGUA GLOVE a truly portable solution.
                    </p>
                </div>

                <div className="glass-card p-8 hover:-translate-y-2 transition-transform duration-300 border-brand-blue/20">
                    <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-brand-blue mb-6">
                        <Zap size={24} />
                    </div>
                    <h3 className="text-xl font-bold mb-4">How It Works</h3>
                    <p className="text-text-muted mb-4">
                        LINGUA GLOVE is equipped with flexible sensors and accelerometers that track finger movements and hand orientation. This data is fed into a lightweight machine learning model running directly on an ESP32 microcontroller.
                    </p>
                    <p className="text-text-muted">
                        The device instantly recognizes the gesture and converts it to speech output, enabling smooth, natural, and immediate conversations.
                    </p>
                </div>
            </div>
        </div>
    );
}
