import { useState } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Mic, Waves } from 'lucide-react';

// Components
import Conversation from './Conversation';
import TTSPanel from './TTSPanel';
import About from './About';
import Auth from './Auth';
import Emergency from './Emergency';
import Learning from './Learning';
import ContactUs from './ContactUs';
import Assistant from './Assistant';

// Home Hero Component
function Home() {
    return (
        <main className="flex-1 flex flex-col items-center justify-center p-6 text-center z-10 relative">
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="max-w-3xl"
            >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brand-orange/30 bg-brand-orange/10 text-brand-orange text-sm mb-6">
                    <Waves size={16} /> Real-Time Hand Gesture Engine
                </div>

                <h2 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
                    Giving Voice to <br />
                    <span className="gradient-text">Silent Expressions</span>
                </h2>

                <p className="text-text-muted text-lg mb-10 max-w-xl mx-auto">
                    Experience lightning-fast conversion of hand gestures into speech using our low-latency machine learning pipeline. Designed specifically for our hardware implementation.
                </p>

                <div className="flex gap-4 justify-center">
                    <Link to="/conversation" className="btn-primary flex items-center gap-2">
                        <Play size={20} fill="currentColor" /> Enter App
                    </Link>
                    <Link to="/about" className="btn-secondary flex items-center gap-2 text-white border-white/20 hover:text-brand-blue hover:border-brand-blue">
                        <Mic size={20} /> Learn More
                    </Link>
                </div>
            </motion.div>
        </main>
    );
}

function App() {
    const location = useLocation();
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    return (
        <div className="min-h-screen relative overflow-hidden flex flex-col bg-dark-900 text-text-main">
            {/* Background Orbs */}
            <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-brand-orange/10 rounded-full blur-[140px] pointer-events-none" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-brand-blue/10 rounded-full blur-[140px] pointer-events-none" />

            {/* Navbar Minimal */}
            {isAuthenticated && (
                <nav className="w-full p-6 flex justify-between items-center z-20 glass-nav sticky top-0 transition-all">
                    <Link to="/" className="text-2xl font-black tracking-widest text-white hover:opacity-80 transition-opacity">
                        LINGUA<span className="text-brand-orange">GLOVE</span>
                    </Link>
                    <div className="hidden md:flex gap-8 text-sm font-medium items-center">
                        <Link to="/" className={`transition-colors ${location.pathname === '/' ? 'text-brand-orange' : 'hover:text-brand-blue'}`}>Home</Link>
                        <Link to="/conversation" className={`transition-colors ${location.pathname === '/conversation' ? 'text-brand-orange' : 'hover:text-brand-blue'}`}>Live App</Link>
                        <Link to="/learning" className={`transition-colors ${location.pathname === '/learning' ? 'text-brand-orange' : 'hover:text-brand-blue'}`}>Learn Signs</Link>
                        <Link to="/tts-settings" className={`transition-colors ${location.pathname === '/tts-settings' ? 'text-brand-orange' : 'hover:text-brand-blue'}`}>TTS Config</Link>
                        <Link to="/emergency" className={`transition-colors ${location.pathname === '/emergency' ? 'text-red-500 font-bold' : 'text-red-400 hover:text-red-300'}`}>Emergency</Link>
                        <Link to="/about" className={`transition-colors ${location.pathname === '/about' ? 'text-brand-orange' : 'hover:text-brand-blue'}`}>About</Link>
                        <Link to="/contact" className={`transition-colors ${location.pathname === '/contact' ? 'text-brand-orange' : 'hover:text-brand-blue'}`}>Contact</Link>
                        <button onClick={() => setIsAuthenticated(false)} className="btn-secondary py-2 px-4 text-xs ml-4">Sign Out</button>
                    </div>
                </nav>
            )}

            {/* Pages Container */}
            <div className="flex-1 relative z-10 w-full max-w-[1400px] mx-auto">
                <AnimatePresence mode="wait">
                    <Routes location={location} key={location.pathname}>
                        {!isAuthenticated ? (
                            <>
                                <Route path="/auth" element={<Auth onLogin={() => setIsAuthenticated(true)} />} />
                                <Route path="*" element={<Auth onLogin={() => setIsAuthenticated(true)} />} />
                            </>
                        ) : (
                            <>
                                <Route path="/" element={<Home />} />
                                <Route path="/conversation" element={<motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}><Conversation /></motion.div>} />
                                <Route path="/tts-settings" element={<motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}><TTSPanel /></motion.div>} />
                                <Route path="/about" element={<motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}><About /></motion.div>} />
                                <Route path="/contact" element={<motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}><ContactUs /></motion.div>} />
                                <Route path="/emergency" element={<motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}><Emergency /></motion.div>} />
                                <Route path="/learning" element={<motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}><Learning /></motion.div>} />
                            </>
                        )}
                    </Routes>
                </AnimatePresence>
            </div>

            {/* Global Assistant */}
            {isAuthenticated && <Assistant />}

            {/* Footer Minimal */}
            {isAuthenticated && (
                <footer className="p-4 text-center text-xs text-text-muted z-20 border-t border-white/5 bg-dark-900/50 backdrop-blur-md">
                    <p>Project by DY Patil College of Eng & Tech FYBTech CSE (AI & ML) Students | Lingua Glove &copy; {new Date().getFullYear()}</p>
                </footer>
            )}
        </div>
    );
}

export default App;
