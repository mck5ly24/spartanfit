import { useState } from 'react';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import Exercises from './pages/Exercises';
import './App.css';

function App() {
    const [user, setUser] = useState(() => {
        try {
            return JSON.parse(sessionStorage.getItem('user'));
        } catch {
            return null;
        }
    });

    const [page, setPage] = useState('dashboard');

    function logout() {
        sessionStorage.removeItem('token');
        sessionStorage.removeItem('user');
        setUser(null);
        setPage('dashboard');
    }

    if (!user) {
        return <Auth onLogin={setUser} />;
    }

    return (
        <>
            <header className="navbar">
                <button
                    className="brand"
                    onClick={() => setPage('dashboard')}
                >
                    SPARTAN<span>FIT</span>
                </button>

                <nav aria-label="Main navigation">
                    <button
                        className={page === 'dashboard' ? 'active' : ''}
                        onClick={() => setPage('dashboard')}
                    >
                        Dashboard
                    </button>

                    <button
                        className={page === 'exercises' ? 'active' : ''}
                        onClick={() => setPage('exercises')}
                    >
                        Exercises
                    </button>

                    <button className="logout-button" onClick={logout}>
                        Logout
                    </button>
                </nav>
            </header>

            {page === 'dashboard' && <Dashboard user={user} />}
            {page === 'exercises' && <Exercises />}

            <footer>
                © 2026 SpartanFit | Developed by Ronald Hester Jr.
            </footer>
        </>
    );
}

export default App;