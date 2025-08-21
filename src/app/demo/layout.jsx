import React from 'react';

export default function DemoLayout({ children }) {
    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            zIndex: 9999,
            background: '#0a0a0a',
            overflow: 'auto'
        }}>
            {children}
        </div>
    );
} 