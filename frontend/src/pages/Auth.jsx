import { useState } from 'react';
import { apiRequest } from '../api';

export default function Auth({ onLogin }) {
    const [isRegister, setIsRegister] = useState(false);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);

    async function handleSubmit(e) {
        e.preventDefault();
        setError('');
        setMessage('');
        setLoading(true);

        try {
            if (isRegister) {
                await apiRequest('/auth/register', 'POST', {
                    name,
                    email,
                    password
                });

                setIsRegister(false);
                setMessage('Account created! You can now sign in.');
            } else {
                const data = await apiRequest('/auth/login', 'POST', {
                    email,
                    password
                });

                sessionStorage.setItem('token', data.token);
                sessionStorage.setItem('user', JSON.stringify(data.user));

                onLogin(data.user);
            }
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="auth-page">
            <section className="auth-card">
                <h1>SPARTAN<span>FIT</span></h1>

                <p>Train with purpose. Track your progress.</p>

                <h2>{isRegister ? 'Create Account' : 'Welcome Back'}</h2>

                {error && <p className="error" role="alert">{error}</p>}
                {message && <p className="success" role="status">{message}</p>}

                <form onSubmit={handleSubmit}>
                    {isRegister && (
                        <label>
                            Full Name
                            <input
                                type="text"
                                value={name}
                                onChange={e => setName(e.target.value)}
                                maxLength={100}
                                required
                            />
                        </label>
                    )}

                    <label>
                        Email
                        <input
                            type="email"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            required
                        />
                    </label>

                    <label>
                        Password
                        <input
                            type="password"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            minLength={8}
                            required
                        />
                    </label>

                    <button type="submit" disabled={loading}>
                        {loading
                            ? 'Please wait...'
                            : isRegister
                            ? 'Create Account'
                            : 'Sign In'}
                    </button>
                </form>

                <button
                    className="text-button"
                    onClick={() => {
                        setIsRegister(!isRegister);
                        setError('');
                        setMessage('');
                    }}
                >
                    {isRegister
                        ? 'Already have an account? Sign in'
                        : "Don't have an account? Register"}
                </button>
            </section>
        </main>
    );
}