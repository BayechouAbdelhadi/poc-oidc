import React from 'react';

interface DebugInfoProps {
    keycloak: any;
    authenticated: boolean;
    error: string | null;
}

const DebugInfo: React.FC<DebugInfoProps> = ({ keycloak, authenticated, error }) => {
    const urlParams = new URLSearchParams(window.location.search);
    const errorParam = urlParams.get('error');
    const stateParam = urlParams.get('state');
    const codeParam = urlParams.get('code');

    return (
        <div style={{
            background: '#f5f5f5',
            padding: '1rem',
            margin: '1rem 0',
            borderRadius: '4px',
            fontSize: '0.9em',
            border: '1px solid #ddd'
        }}>
            <h4>🐛 Debug Information</h4>
            <div style={{ marginBottom: '0.5rem' }}>
                <strong>URL Parameters:</strong>
                <ul style={{ margin: '0.5rem 0', paddingLeft: '1.5rem' }}>
                    <li>error: {errorParam || 'none'}</li>
                    <li>state: {stateParam || 'none'}</li>
                    <li>code: {codeParam || 'none'}</li>
                </ul>
            </div>
            <div style={{ marginBottom: '0.5rem' }}>
                <strong>Keycloak Status:</strong>
                <ul style={{ margin: '0.5rem 0', paddingLeft: '1.5rem' }}>
                    <li>Initialized: {keycloak ? 'Yes' : 'No'}</li>
                    <li>Authenticated: {authenticated ? 'Yes' : 'No'}</li>
                    <li>Token: {keycloak?.token ? 'Present' : 'None'}</li>
                </ul>
            </div>
            {error && (
                <div style={{ marginBottom: '0.5rem' }}>
                    <strong>Error:</strong> {error}
                </div>
            )}
            <div style={{ marginTop: '1rem' }}>
                <button
                    onClick={() => {
                        // Clear URL parameters and reload
                        window.history.replaceState({}, document.title, window.location.pathname);
                        window.location.reload();
                    }}
                    style={{
                        background: '#007bff',
                        color: 'white',
                        border: 'none',
                        padding: '0.5rem 1rem',
                        borderRadius: '4px',
                        cursor: 'pointer'
                    }}
                >
                    Clear URL & Reload
                </button>
            </div>
        </div>
    );
};

export default DebugInfo;
