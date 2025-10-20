import React, { useState } from 'react';

interface EmergencyBypassProps {
    onBypass: () => void;
}

const EmergencyBypass: React.FC<EmergencyBypassProps> = ({ onBypass }) => {
    const [showBypass, setShowBypass] = useState(false);

    if (!showBypass) {
        return (
            <div style={{
                background: '#fff3cd',
                border: '1px solid #ffeaa7',
                padding: '0.5rem',
                margin: '1rem 0',
                borderRadius: '4px',
                textAlign: 'center'
            }}>
                <button
                    onClick={() => setShowBypass(true)}
                    style={{
                        background: 'transparent',
                        border: 'none',
                        color: '#856404',
                        textDecoration: 'underline',
                        cursor: 'pointer'
                    }}
                >
                    Having redirect issues? Click here for emergency bypass
                </button>
            </div>
        );
    }

    return (
        <div style={{
            background: '#f8d7da',
            border: '1px solid #f5c6cb',
            padding: '1rem',
            margin: '1rem 0',
            borderRadius: '4px'
        }}>
            <h4>🚨 Emergency Bypass Mode</h4>
            <p>This will skip Keycloak authentication and show a mock authenticated state for testing purposes.</p>
            <div style={{ margin: '1rem 0' }}>
                <button
                    onClick={onBypass}
                    style={{
                        background: '#dc3545',
                        color: 'white',
                        border: 'none',
                        padding: '0.5rem 1rem',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        marginRight: '1rem'
                    }}
                >
                    Enable Bypass Mode
                </button>
                <button
                    onClick={() => setShowBypass(false)}
                    style={{
                        background: '#6c757d',
                        color: 'white',
                        border: 'none',
                        padding: '0.5rem 1rem',
                        borderRadius: '4px',
                        cursor: 'pointer'
                    }}
                >
                    Cancel
                </button>
            </div>
        </div>
    );
};

export default EmergencyBypass;
