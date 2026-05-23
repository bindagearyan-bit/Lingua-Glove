import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Volume2, VolumeX, Mic, Activity, AlertTriangle } from 'lucide-react';

export default function Conversation() {
    const [messages, setMessages] = useState([]);
    const [isTTSMuted, setIsTTSMuted] = useState(false);
    const synth = window.speechSynthesis;
    // Mock hardware data stream
    const [sensorActive, setSensorActive] = useState(false);

    // Mocking WebSocket behavior with a local interval for demo
    useEffect(() => {
        let interval;
        if (sensorActive) {
            interval = setInterval(() => {
                // Randomly "recognize" some signs
                const signs = ["Hello", "How are you", "I need water", "Thank you", "Emergency"];
                const randomSign = signs[Math.floor(Math.random() * signs.length)];

                handleNewSign(randomSign);
            }, 5000);
        }
        return () => clearInterval(interval);
    }, [sensorActive, isTTSMuted]);

    const handleNewSign = (text) => {
        const newMsg = { id: Date.now(), text, timestamp: new Date().toLocaleTimeString() };
        setMessages(prev => [...prev, newMsg]);

        // TTS Playback
        if (!isTTSMuted) {
            const utterThis = new SpeechSynthesisUtterance(text);
            // Optional: adjust voice, pitch, rate here
            if (text === "Emergency") {
                utterThis.volume = 1;
                utterThis.rate = 1.2;
                utterThis.pitch = 1.5;
            }
            synth.speak(utterThis);
        }

        // Haptic feedback if supported
        if ("vibrate" in navigator) {
            navigator.vibrate(50);
        }
    };

    return (
        <div className="flex-1 flex flex-col md:flex-row p-6 gap-6 h-[calc(100vh-100px)]">
            {/* Left Panel: Hardware Stream / Live State */}
            <div className="flex-1 glass-card p-6 flex flex-col relative overflow-hidden">
                <h3 className="text-xl font-heading font-bold mb-4 flex items-center gap-2">
                    <Activity className={sensorActive ? "text-green-500" : "text-text-muted"} />
                    ESP32 Sensor Link
                </h3>

                <div className="flex-1 flex flex-col items-center justify-center border-2 border-dashed border-white/10 rounded-xl relative">
                    {sensorActive ? (
                        <motion.div
                            animate={{ scale: [1, 1.05, 1], opacity: [0.5, 1, 0.5] }}
                            transition={{ repeat: Infinity, duration: 2 }}
                            className="text-brand-blue flex flex-col items-center gap-4"
                        >
                            <Mic size={48} />
                            <p>Receiving Hand Gestures...</p>
                        </motion.div>
                    ) : (
                        <div className="text-text-muted flex flex-col items-center gap-4">
                            <Mic size={48} className="opacity-50" />
                            <p>Hardware Disconnected</p>
                        </div>
                    )}
                </div>

                <button
                    onClick={() => setSensorActive(!sensorActive)}
                    className={`mt-6 w-full py-4 rounded-xl font-bold transition-all ${sensorActive ? "bg-red-500/20 text-red-500 border border-red-500/50 hover:bg-red-500/30" : "btn-primary"
                        }`}
                >
                    {sensorActive ? "Stop Receiving" : "Connect Hardware Simulator"}
                </button>
            </div>

            {/* Right Panel: Conversation Log */}
            <div className="flex-1 glass-card p-6 flex flex-col">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-heading font-bold">Transcription Log</h3>
                    <button
                        onClick={() => setIsTTSMuted(!isTTSMuted)}
                        className="p-2 rounded-full hover:bg-white/10 text-text-muted transition-colors"
                    >
                        {isTTSMuted ? <VolumeX /> : <Volume2 className="text-brand-orange" />}
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto space-y-4 pr-2">
                    {messages.length === 0 ? (
                        <p className="text-center text-text-muted mt-10">No signs recognized yet.</p>
                    ) : (
                        messages.map((msg, i) => (
                            <motion.div
                                key={msg.id}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className={`p-4 rounded-xl border ${msg.text === "Emergency"
                                    ? "bg-red-500/10 border-red-500 text-red-500 shadow-[0_0_15px_rgba(239,68,68,0.3)]"
                                    : "bg-white/5 border-white/10"
                                    }`}
                            >
                                <div className="flex justify-between items-start mb-1">
                                    <span className="text-xs opacity-50">{msg.timestamp}</span>
                                    {msg.text === "Emergency" && <AlertTriangle size={16} />}
                                </div>
                                <p className="text-lg">{msg.text}</p>
                            </motion.div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}
