import React, { useState } from 'react';
import axios from 'axios';

interface SignupFormProps {
    onSignup: (token: string) => void;
    onError: (error: string) => void;
}

const SignupForm: React.FC<SignupFormProps> = ({ onSignup, onError }) => {
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        firstName: '',
        lastName: '',
        password: '',
        confirmPassword: ''
    });
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        onError(''); // Clear previous errors

        // Validate passwords match
        if (formData.password !== formData.confirmPassword) {
            onError('Passwords do not match');
            setLoading(false);
            return;
        }

        // Validate password strength
        if (formData.password.length < 6) {
            onError('Password must be at least 6 characters long');
            setLoading(false);
            return;
        }

        try {
            const backendUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:3000';

            // Use OIDC registration endpoint
            const registerResponse = await axios.post(
                `${backendUrl}/oidc/register`,
                {
                    username: formData.username,
                    email: formData.email,
                    firstName: formData.firstName,
                    lastName: formData.lastName,
                    password: formData.password
                },
                {
                    headers: {
                        'Content-Type': 'application/json',
                    }
                }
            );

            // Registration includes auto-login
            onSignup(registerResponse.data.access_token);
        } catch (error: any) {
            console.error('Signup failed:', error);
            if (error.response?.status === 409 || error.message?.includes('already exists')) {
                onError('User already exists with this username or email. Please try logging in instead.');
            } else if (error.response?.status === 400) {
                onError('Please check your information');
            } else if (error.response?.status === 404) {
                onError('Registration endpoint not found. Please check backend configuration.');
            } else if (error.response?.status === 0) {
                onError('Network error: Please check if backend is running');
            } else {
                onError(`Signup failed: ${error.response?.data?.message || error.message}`);
            }
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    return (
        <form onSubmit={handleSubmit} style={{ maxWidth: '400px', margin: '0 auto' }}>
            <h3>Create Account</h3>
            <div style={{
                background: '#d1ecf1',
                border: '1px solid #bee5eb',
                padding: '1rem',
                marginBottom: '1rem',
                borderRadius: '4px',
                fontSize: '0.9em'
            }}>
                <strong>Welcome!</strong> Create your account to access the NASIA application. Your account will be created and you'll be automatically logged in.
            </div>

            <div style={{ marginBottom: '1rem' }}>
                <label htmlFor="username" style={{ display: 'block', marginBottom: '0.5rem' }}>
                    Username: *
                </label>
                <input
                    type="text"
                    id="username"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    required
                    style={{
                        width: '100%',
                        padding: '0.5rem',
                        border: '1px solid #ddd',
                        borderRadius: '4px',
                        fontSize: '1rem'
                    }}
                />
            </div>
            <div style={{ marginBottom: '1rem' }}>
                <label htmlFor="email" style={{ display: 'block', marginBottom: '0.5rem' }}>
                    Email: *
                </label>
                <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    style={{
                        width: '100%',
                        padding: '0.5rem',
                        border: '1px solid #ddd',
                        borderRadius: '4px',
                        fontSize: '1rem'
                    }}
                />
            </div>
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
                <div style={{ flex: 1 }}>
                    <label htmlFor="firstName" style={{ display: 'block', marginBottom: '0.5rem' }}>
                        First Name: *
                    </label>
                    <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        required
                        style={{
                            width: '100%',
                            padding: '0.5rem',
                            border: '1px solid #ddd',
                            borderRadius: '4px',
                            fontSize: '1rem'
                        }}
                    />
                </div>
                <div style={{ flex: 1 }}>
                    <label htmlFor="lastName" style={{ display: 'block', marginBottom: '0.5rem' }}>
                        Last Name: *
                    </label>
                    <input
                        type="text"
                        id="lastName"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        required
                        style={{
                            width: '100%',
                            padding: '0.5rem',
                            border: '1px solid #ddd',
                            borderRadius: '4px',
                            fontSize: '1rem'
                        }}
                    />
                </div>
            </div>
            <div style={{ marginBottom: '1rem' }}>
                <label htmlFor="password" style={{ display: 'block', marginBottom: '0.5rem' }}>
                    Password: *
                </label>
                <input
                    type="password"
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    minLength={6}
                    style={{
                        width: '100%',
                        padding: '0.5rem',
                        border: '1px solid #ddd',
                        borderRadius: '4px',
                        fontSize: '1rem'
                    }}
                />
            </div>
            <div style={{ marginBottom: '1rem' }}>
                <label htmlFor="confirmPassword" style={{ display: 'block', marginBottom: '0.5rem' }}>
                    Confirm Password: *
                </label>
                <input
                    type="password"
                    id="confirmPassword"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                    minLength={6}
                    style={{
                        width: '100%',
                        padding: '0.5rem',
                        border: '1px solid #ddd',
                        borderRadius: '4px',
                        fontSize: '1rem'
                    }}
                />
            </div>
            <button
                type="submit"
                disabled={loading}
                style={{
                    width: '100%',
                    padding: '0.75rem',
                    background: '#28a745',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    fontSize: '1rem',
                    cursor: loading ? 'not-allowed' : 'pointer',
                    opacity: loading ? 0.6 : 1
                }}
            >
                {loading ? 'Creating Account...' : 'Create Account'}
            </button>
        </form>
    );
};

export default SignupForm;