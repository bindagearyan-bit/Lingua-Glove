import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Hand, RotateCcw, PlayCircle } from 'lucide-react';

export default function Learning() {
    const [activeSign, setActiveSign] = useState(null);

    const signs = [
        { id: 'water', name: 'Water (W)', description: 'Index, Middle, and Ring fingers are straight up. Thumb holds Pinky down.', difficulty: 'Medium', animationUrl: '/signs/w_finger.png' },
        { id: 'hi', name: 'Hi (5 fingers up)', description: 'All 5 fingers are extended straight up.', difficulty: 'Easy', animationUrl: '/signs/hello.png' },
        { id: 'how_are_you', name: 'How are you? (Ring finger down)', description: 'Only the ring finger is bent down, all other fingers are straight up.', difficulty: 'Medium', animationUrl: '/signs/help.png' },
        { id: 'friends', name: 'Let\'s be friends (Pinky & Ring down)', description: 'Pinky finger and ring finger are down, while others are up.', difficulty: 'Hard', animationUrl: '/signs/pinky_only.png' },
        { id: 'help', name: 'Help (Fist closed)', description: 'All five fingers are completely bent into a tight fist.', difficulty: 'Easy', animationUrl: '/signs/fist.png' },
    ];

    return (
        <div className="p-6 max-w-6xl mx-auto h-[calc(100vh-100px)] flex flex-col md:flex-row gap-8">

            {/* Sidebar List */}
            <div className="w-full md:w-1/3 glass-card p-6 flex flex-col">
                <div className="flex items-center gap-3 mb-8 pb-4 border-b border-white/10">
                    <BookOpen className="text-brand-blue" size={28} />
                    <h2 className="text-2xl font-black">Sign Library</h2>
                </div>

                <div className="flex-1 overflow-y-auto pr-2 space-y-3">
                    {signs.map((sign) => (
                        <button
                            key={sign.id}
                            onClick={() => setActiveSign(sign)}
                            className={`w-full text-left p-4 rounded-xl border transition-all duration-300 ${activeSign?.id === sign.id
                                ? 'bg-brand-blue/20 border-brand-blue shadow-[0_0_15px_rgba(77,159,255,0.2)]'
                                : 'bg-white/5 border-transparent hover:bg-white/10'
                                }`}
                        >
                            <div className="flex justify-between items-center">
                                <span className="font-bold text-lg">{sign.name}</span>
                                <span className={`text-xs px-2 py-1 rounded-full ${sign.difficulty === 'Easy' ? 'bg-green-500/20 text-green-400' : 'bg-orange-500/20 text-orange-400'
                                    }`}>
                                    {sign.difficulty}
                                </span>
                            </div>
                        </button>
                    ))}
                </div>
            </div>

            {/* Main Simulation Area */}
            <div className="w-full md:w-2/3 glass-card p-8 flex flex-col justify-center items-center relative overflow-hidden">
                <AnimatePresence mode="wait">
                    {activeSign ? (
                        <motion.div
                            key={activeSign.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            className="text-center w-full max-w-lg z-10"
                        >
                            <div className="w-48 h-48 mx-auto bg-dark-900 border-2 border-brand-blue/30 rounded-3xl flex items-center justify-center text-7xl mb-8 relative shadow-[0_0_30px_rgba(77,159,255,0.1)] overflow-hidden">
                                <motion.img
                                    src={activeSign.animationUrl}
                                    alt={activeSign.name}
                                    className="w-full h-full object-cover"
                                    animate={{ scale: [0.95, 1.05, 0.95] }}
                                    transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                                />

                                {/* Overlay Scanning line effect */}
                                <motion.div
                                    animate={{ top: ['0%', '100%', '0%'] }}
                                    transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
                                    className="absolute left-0 w-full h-1 bg-brand-blue/50 blur-[2px] z-20"
                                />
                            </div>

                            <h3 className="text-4xl font-black mb-4 gradient-text">{activeSign.name}</h3>
                            <p className="text-text-muted text-lg mb-8 leading-relaxed">
                                {activeSign.description}
                            </p>

                            <div className="flex gap-4 justify-center">
                                <button className="btn-primary flex items-center gap-2">
                                    <PlayCircle size={20} />
                                </button>
                                <button className="btn-secondary flex items-center gap-2 border-white/20 text-white">
                                    <RotateCcw size={20} /> Interactive Practice
                                </button>
                            </div>
                        </motion.div>
                    ) : (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-center text-text-muted z-10"
                        >
                            <Hand size={64} className="mx-auto mb-6 opacity-20" />
                            <h3 className="text-2xl font-bold mb-2 text-white/50">Select a sign to start learning</h3>
                            <p>Choose a gesture from the library to view the simulation.</p>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Ambient background decoration */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-brand-blue/5 rounded-full blur-[100px] pointer-events-none" />
            </div>
        </div>
    );
}
