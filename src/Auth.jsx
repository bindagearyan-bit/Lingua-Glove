import { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, Mail, User, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Auth({ onLogin }) {
    const [isLogin, setIsLogin] = useState(true);
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (onLogin) onLogin();
        navigate('/');
    };

    return (
        <div className="flex-1 flex justify-center items-center p-6 h-[calc(100vh-100px)]">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="w-full max-w-md glass-card p-8 border-brand-orange/20 shadow-2xl shadow-brand-orange/10"
            >
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-heading font-black mb-2 text-white">
                        {isLogin ? "Welcome Back" : "Join "}
                        <span className="gradient-text">{isLogin ? "" : "LINGUA GLOVE"}</span>
                    </h2>
                    <p className="text-text-muted text-sm font-body">
                        {isLogin ? "Sign in to access your custom gestures." : "Sign up to start saving conversation history."}
                    </p>
                </div>

                <form className="space-y-4 font-body" onSubmit={handleSubmit}>
                    {!isLogin && (
                        <div>
                            <label className="block text-sm text-text-muted mb-1">Full Name</label>
                            <div className="relative">
                                <User size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
                                <input
                                    type="text"
                                    className="w-full bg-dark-900/50 backdrop-blur-sm border border-white/10 rounded-lg p-3 pl-10 text-white focus:outline-none focus:border-brand-orange transition-colors"
                                    placeholder="John Doe"
                                    required
                                />
                            </div>
                        </div>
                    )}

                    <div>
                        <label className="block text-sm text-text-muted mb-1">Email</label>
                        <div className="relative">
                            <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
                            <input
                                type="email"
                                className="w-full bg-dark-900/50 backdrop-blur-sm border border-white/10 rounded-lg p-3 pl-10 text-white focus:outline-none focus:border-brand-orange transition-colors"
                                placeholder="email@example.com"
                                required
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm text-text-muted mb-1">Password</label>
                        <div className="relative">
                            <Lock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
                            <input
                                type="password"
                                className="w-full bg-dark-900/50 backdrop-blur-sm border border-white/10 rounded-lg p-3 pl-10 text-white focus:outline-none focus:border-brand-orange transition-colors"
                                placeholder="••••••••"
                                required
                            />
                        </div>
                    </div>

                    <button type="submit" className="btn-primary w-full mt-4 flex items-center justify-center gap-2">
                        {isLogin ? "Sign In" : "Create Account"} <ArrowRight size={18} />
                    </button>
                </form>

                <p className="text-center text-sm text-text-muted mt-6 font-body">
                    {isLogin ? "Don't have an account? " : "Already have an account? "}
                    <button
                        type="button"
                        onClick={() => setIsLogin(!isLogin)}
                        className="text-brand-orange hover:text-brand-blue transition-colors font-semibold ml-1"
                    >
                        {isLogin ? "Sign Up" : "Log In"}
                    </button>
                </p>
            </motion.div>
        </div>
    );
}
