import React from 'react'

const Header = () => {
    return (
        <header style={{
            display: 'flex',
            justifyContent: 'space-between',
            borderBottom: '2px solid var(--pip-green)',
            paddingBottom: '5px',
            marginBottom: '10px',
            textShadow: '0 0 5px var(--pip-green-dim)'
        }}>
            <div style={{ display: 'flex', gap: '20px' }}>
                <span>AGE 28</span>
            </div>
            <div style={{ display: 'flex', gap: '20px' }}>
                <span>STATUS: ONLINE</span>
            </div>
        </header>
    )
}

export default Header
