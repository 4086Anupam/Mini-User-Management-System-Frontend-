import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await login(email, password);
            toast.success('Welcome back!');
            navigate('/profile');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Login failed');
        }
    }

    return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: 'calc(100vh - 64px)' }}>
            <div className="card" style={{ width: '100%', boxSizing: 'border-box' }}>
                <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                    <h2>Sign in to your account</h2>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                        Or <Link to="/signup" style={{ color: 'var(--primary-color)', textDecoration: 'none' }}>sign up</Link>
                    </p>
                </div>
                <form onSubmit={handleSubmit}>
                    <div>
                        <label>Email address</label>
                        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                    </div>
                    <div>
                        <label>Password</label>
                        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                    </div>
                    <button type="submit" className="primary" style={{ width: '100%', marginTop: '1rem' }}>Sign in</button>
                </form>
            </div>
        </div>
    );
};

export default Login;
