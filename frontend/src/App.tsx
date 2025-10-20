import React, { useState } from 'react'
import axios from 'axios'
import LoginForm from './LoginForm'
import SignupForm from './SignupForm'

interface User {
    sub: string
    preferred_username: string
    email: string
    roles: string[]
}

interface BackendResponse {
    message: string
    timestamp?: string
}

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:3000'

function App() {
    const [authenticated, setAuthenticated] = useState(false)
    const [user, setUser] = useState<User | null>(null)
    const [backendData, setBackendData] = useState<BackendResponse | null>(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [showSignup, setShowSignup] = useState(false)
    const [accessToken, setAccessToken] = useState<string | null>(null)

    const handleLogin = async (token: string) => {
        setAccessToken(token);
        setLoading(true);
        setError(null);

        try {
            // Get user info from custom OIDC backend
            const userResponse = await axios.get(
                `${BACKEND_URL}/oidc/userinfo`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setUser({
                sub: userResponse.data.sub,
                preferred_username: userResponse.data.preferred_username,
                email: userResponse.data.email,
                roles: [] // Custom OIDC doesn't have roles yet
            });

            setAuthenticated(true);
        } catch (error) {
            console.error('Failed to get user info:', error);
            setError('Failed to load user information');
        } finally {
            setLoading(false);
        }
    };

    const handleSignup = async (token: string) => {
        await handleLogin(token); // Same process as login
    };

    const handleLogout = () => {
        setAuthenticated(false);
        setUser(null);
        setAccessToken(null);
        setBackendData(null);
        setError(null);
    };

    const fetchBackendData = async () => {
        if (!accessToken) return;

        try {
            setLoading(true);
            setError(null);

            // Use the JWT token directly for protected route
            const protectedResponse = await axios.get(`${BACKEND_URL}/protected`, {
                headers: {
                    Authorization: `Bearer ${accessToken}`
                }
            });

            setBackendData(protectedResponse.data);
        } catch (error) {
            console.error('Backend request failed:', error);
            setError('Failed to fetch data from backend');
        } finally {
            setLoading(false);
        }
    };

    if (loading && !authenticated) {
        return (
            <div className="container">
                <h1>NASIA Frontend</h1>
                <div className="status info">Loading...</div>
            </div>
        );
    }

    return (
        <div className="container">
            <h1>NASIA Frontend</h1>

            {error && (
                <div className="status error">{error}</div>
            )}

            {!authenticated ? (
                <div className="card">
                    <h2>Welcome to NASIA</h2>
                    <p>Please log in or create an account to access the application</p>

                    {!showSignup ? (
                        <>
                            <LoginForm onLogin={handleLogin} onError={setError} />
                            <div style={{ textAlign: 'center', marginTop: '1rem' }}>
                                <p>Don't have an account?</p>
                                <button
                                    onClick={() => setShowSignup(true)}
                                    style={{
                                        background: 'transparent',
                                        border: 'none',
                                        color: '#007bff',
                                        textDecoration: 'underline',
                                        cursor: 'pointer'
                                    }}
                                >
                                    Create Account
                                </button>
                            </div>
                        </>
                    ) : (
                        <>
                            <SignupForm onSignup={handleSignup} onError={setError} />
                            <div style={{ textAlign: 'center', marginTop: '1rem' }}>
                                <p>Already have an account?</p>
                                <button
                                    onClick={() => setShowSignup(false)}
                                    style={{
                                        background: 'transparent',
                                        border: 'none',
                                        color: '#007bff',
                                        textDecoration: 'underline',
                                        cursor: 'pointer'
                                    }}
                                >
                                    Login
                                </button>
                            </div>
                        </>
                    )}
                </div>
            ) : (
                <div className="card">
                    <h2>Welcome, {user?.preferred_username}!</h2>
                    <div className="status success">Authenticated with Custom OIDC</div>

                    <div style={{ margin: '1rem 0' }}>
                        <h3>User Information:</h3>
                        <p><strong>Email:</strong> {user?.email}</p>
                        <p><strong>Roles:</strong> {user?.roles.join(', ')}</p>
                    </div>

                    <div style={{ margin: '1rem 0' }}>
                        <button onClick={fetchBackendData} disabled={loading}>
                            {loading ? 'Loading...' : 'Test Backend Connection'}
                        </button>
                        <button onClick={handleLogout} style={{ marginLeft: '1rem' }}>
                            Logout
                        </button>
                    </div>

                    {backendData && (
                        <div className="card">
                            <h3>Backend Response:</h3>
                            <div className="status success">{backendData.message}</div>
                            {backendData.timestamp && (
                                <p><strong>Timestamp:</strong> {backendData.timestamp}</p>
                            )}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}

export default App;