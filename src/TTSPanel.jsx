import { useState, useEffect } from 'react';
import { Settings, Sliders, Type } from 'lucide-react';

export default function TTSPanel() {
    const [voices, setVoices] = useState([]);
    const [selectedVoiceIndex, setSelectedVoiceIndex] = useState(0);
    const [pitch, setPitch] = useState(1);
    const [rate, setRate] = useState(1);
    const [testText, setTestText] = useState("This is how my voice sounds.");

    useEffect(() => {
        const populateVoices = () => {
            const availVoices = window.speechSynthesis.getVoices();
            setVoices(availVoices);
        };

        populateVoices();
        if (speechSynthesis.onvoiceschanged !== undefined) {
            speechSynthesis.onvoiceschanged = populateVoices;
        }
    }, []);

    const handleTestSpeech = () => {
        if (!testText) return;
        const utterance = new SpeechSynthesisUtterance(testText);
        utterance.voice = voices[selectedVoiceIndex];
        utterance.pitch = pitch;
        utterance.rate = rate;
        window.speechSynthesis.speak(utterance);
    };

    return (
        <div className="p-6 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brand-orange/30 bg-brand-orange/10 text-brand-orange text-sm mb-6">
                <Settings size={16} /> TTS Engine Configuration
            </div>

            <div className="glass-card p-8">
                <h2 className="text-2xl font-bold mb-8">Voice Settings</h2>

                <div className="space-y-8">
                    {/* Voice Selector */}
                    <div>
                        <label className="block text-sm font-medium text-text-muted mb-2 mb-2 flex items-center gap-2">
                            <Type size={16} /> Choose Voice Profile
                        </label>
                        <select
                            className="w-full bg-dark-900 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-brand-blue"
                            value={selectedVoiceIndex}
                            onChange={(e) => setSelectedVoiceIndex(e.target.value)}
                        >
                            {voices.map((voice, index) => (
                                <option key={index} value={index}>
                                    {voice.name} ({voice.lang})
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Sliders */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                            <label className="block text-sm font-medium text-text-muted mb-4 flex justify-between">
                                <span className="flex items-center gap-2"><Sliders size={16} /> Pitch</span>
                                <span className="text-brand-orange font-mono">{pitch}</span>
                            </label>
                            <input
                                type="range" min="0.1" max="2" step="0.1"
                                value={pitch} onChange={(e) => setPitch(parseFloat(e.target.value))}
                                className="w-full accent-brand-orange"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-text-muted mb-4 flex justify-between">
                                <span className="flex items-center gap-2"><Sliders size={16} /> Speed (Rate)</span>
                                <span className="text-brand-orange font-mono">{rate}</span>
                            </label>
                            <input
                                type="range" min="0.1" max="2" step="0.1"
                                value={rate} onChange={(e) => setRate(parseFloat(e.target.value))}
                                className="w-full accent-brand-orange"
                            />
                        </div>
                    </div>

                    {/* Test Input */}
                    <div className="pt-6 border-t border-white/10">
                        <label className="block text-sm font-medium text-text-muted mb-2">Test Synthesizer</label>
                        <div className="flex gap-4">
                            <input
                                type="text"
                                value={testText}
                                onChange={(e) => setTestText(e.target.value)}
                                className="flex-1 bg-dark-900 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-brand-orange"
                            />
                            <button onClick={handleTestSpeech} className="btn-primary whitespace-nowrap">
                                Test Audio
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
