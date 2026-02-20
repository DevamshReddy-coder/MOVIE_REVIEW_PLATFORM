import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { Mail, Lock, User, ArrowRight } from 'lucide-react';
import { toast } from 'react-hot-toast';
import './Auth.css';

const Auth = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: ''
    });
    const [error, setError] = useState('');
    const { login, register } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        const loadingToast = toast.loading(isLogin ? 'Signing in...' : 'Creating account...');

        let result;
        if (isLogin) {
            result = await login(formData.email, formData.password);
        } else {
            result = await register(formData.username, formData.email, formData.password);
        }

        toast.dismiss(loadingToast);

        if (result.success) {
            toast.success(isLogin ? 'Welcome back!' : 'Account created successfully!');
            navigate('/');
        } else {
            setError(result.message);
            toast.error(result.message);
        }
    };

    return (
        <div className="auth-page">
            <motion.div
                className="auth-card glass"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
            >
                <div className="auth-header">
                    <h2>{isLogin ? 'Welcome Back' : 'Join CineCritiq'}</h2>
                    <p>{isLogin ? 'Enter your details to track your movies' : 'Create an account to start reviewing'}</p>
                </div>

                {error && <div className="error-msg">{error}</div>}

                <form onSubmit={handleSubmit}>
                    {!isLogin && (
                        <div className="input-group">
                            <User size={20} />
                            <input
                                type="text"
                                placeholder="Username"
                                required
                                value={formData.username}
                                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                            />
                        </div>
                    )}
                    <div className="input-group">
                        <Mail size={20} />
                        <input
                            type="email"
                            placeholder="Email Address"
                            required
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        />
                    </div>
                    <div className="input-group">
                        <Lock size={20} />
                        <input
                            type="password"
                            placeholder="Password"
                            required
                            value={formData.password}
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        />
                    </div>

                    <button type="submit" className="btn-primary auth-btn">
                        {isLogin ? 'Sign In' : 'Sign Up'} <ArrowRight size={20} />
                    </button>
                </form>

                <div className="auth-footer">
                    <span>{isLogin ? "Don't have an account?" : "Already have an account?"}</span>
                    <button onClick={() => setIsLogin(!isLogin)} className="toggle-btn">
                        {isLogin ? 'Create Account' : 'Login'}
                    </button>
                </div>
            </motion.div>
        </div>
    );
};

export default Auth;
