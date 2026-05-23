import { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, ShieldAlert, Droplets, Stethoscope, PhoneCall } from 'lucide-react';

export default function Emergency() {
    const [activeAlert, setActiveAlert] = useState(null);

    const emergencyActions = [
        { id: 'police', label: 'Call Police', icon: <ShieldAlert size={48} />, color: 'bg-blue-600', text: 'I need police assistance immediately.' },
        { id: 'doctor', label: 'Need Doctor', icon: <Stethoscope size={48} />, color: 'bg-red-600', text: 'I need a doctor or medical help urgently.' },
        { id: 'water', label: 'Need Water', icon: <Droplets size={48} />, color: 'bg-cyan-600', text: 'I need water please.' },
        { id: 'help', label: 'General Help', icon: <AlertCircle size={48} />, color: 'bg-orange-600', text: 'Please help me, it is an emergency.' }
    ];

    const triggerAlert = (action) => {
        setActiveAlert(action.id);

        // Play loud TTS instantly
        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel(); // cancel any ongoing speech
            const utterance = new SpeechSynthesisUtterance(action.text);
            utterance.volume = 1; // max volume
            utterance.rate = 1.2;
            utterance.pitch = 1.5;
            window.speechSynthesis.speak(utterance);
        }

        // Vibrate intensely if supported
        if ('vibrate' in navigator) {
            navigator.vibrate([200, 100, 200, 100, 500]);
        }

        setTimeout(() => setActiveAlert(null), 3000);
    };

    return (
        <div className="p-6 max-w-5xl mx-auto h-[calc(100vh-100px)] flex flex-col">
            <div className="text-center mb-8">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-red-500/50 bg-red-500/20 text-red-500 font-bold mb-6 animate-pulse">
                    <PhoneCall size={18} /> Emergency Mode
                </div>
                <h2 className="text-4xl md:text-5xl font-black mb-4">
                    Quick <span className="text-red-500">Assistance</span>
                </h2>
                <p className="text-text-muted text-lg">Tap any button below to instantly broadcast a loud audio alert.</p>
            </div>

            <div className="grid grid-cols-2 gap-6 flex-1 max-h-[600px]">
                {emergencyActions.map((action) => (
                    <motion.button
                        key={action.id}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => triggerAlert(action)}
                        className={`
              relative overflow-hidden rounded-3xl flex flex-col items-center justify-center gap-6
              transition-all duration-300 border-2
              ${activeAlert === action.id
                                ? `${action.color} border-white shadow-[0_0_50px_rgba(255,255,255,0.5)]`
                                : 'bg-dark-800/60 border-white/10 hover:border-white/30'}
            `}
                    >
                        {/* Background glow when active */}
                        {activeAlert === action.id && (
                            <div className="absolute inset-0 bg-white/20 animate-pulse pointer-events-none" />
                        )}

                        <div className={`
              w-24 h-24 rounded-full flex items-center justify-center
              ${activeAlert === action.id ? 'bg-white text-black' : `${action.color} text-white`}
            `}>
                            {action.icon}
                        </div>

                        <span className={`text-2xl font-bold ${activeAlert === action.id ? 'text-white' : 'text-text-main'}`}>
                            {action.label}
                        </span>
                    </motion.button>
                ))}
            </div>
        </div>
    );
}
