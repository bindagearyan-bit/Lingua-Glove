import { useState } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Assistant = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { text: "Hello! How can I assist you with LinguaGlove today?", sender: 'ai' }
    ]);
    const [input, setInput] = useState('');

    const handleSend = (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        setMessages(prev => [...prev, { text: input, sender: 'user' }]);
        setInput('');

        setTimeout(() => {
            setMessages(prev => [...prev, { text: "I am a simulated assistant running in the new glassmorphic UI. How do you like the blurred backgrounds?", sender: 'ai' }]);
        }, 1000);
    };

    return (
        <div className="fixed bottom-6 right-6 z-[9999] flex flex-col items-end gap-4">
            <AnimatePresence>
                {isOpen && (
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="glass-card w-80 h-[400px] flex flex-col overflow-hidden shadow-2xl shadow-brand-orange/20"
                    >
                        {/* Header */}
                        <div className="p-4 border-b border-white/10 flex items-center justify-between">
                            <div>
                                <h3 className="font-heading font-bold text-white">AI Assistant</h3>
                                <p className="text-xs text-text-muted">Always here to help</p>
                            </div>
                            <button onClick={() => setIsOpen(false)} className="text-text-muted hover:text-white transition-colors">
                                <X size={20} />
                            </button>
                        </div>

                        {/* Messages Area */}
                        <div className="flex-1 p-4 overflow-y-auto flex flex-col gap-3 font-body">
                            {messages.map((msg, i) => (
                                <div key={i} className={`px-4 py-2 text-sm rounded-2xl max-w-[85%] ${msg.sender === 'user' ? 'bg-brand-orange text-white self-end rounded-br-sm shadow-md shadow-brand-orange/20' : 'bg-white/5 text-text-main self-start rounded-bl-sm border border-white/5'}`}>
                                    {msg.text}
                                </div>
                            ))}
                        </div>

                        {/* Input Area */}
                        <form onSubmit={handleSend} className="p-3 border-t border-white/10 flex gap-2 items-center bg-dark-900/30">
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="Type a message..."
                                className="flex-1 bg-white/5 border border-white/10 rounded-full px-4 py-2 text-sm text-text-main outline-none focus:border-brand-orange transition-colors"
                            />
                            <button type="submit" className="p-2 bg-brand-orange text-white rounded-full flex items-center justify-center hover:opacity-90 transition-opacity disabled:opacity-50" disabled={!input.trim()}>
                                <Send size={16} />
                            </button>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Toggle Button */}
            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsOpen(!isOpen)}
                className="w-14 h-14 bg-brand-orange text-white rounded-full flex items-center justify-center shadow-lg shadow-brand-orange/30 border border-brand-orangeSubtle/50"
            >
                {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
            </motion.button>
        </div>
    );
};

export default Assistant;
