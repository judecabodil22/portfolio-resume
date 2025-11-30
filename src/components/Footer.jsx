import React from 'react'

const Footer = () => {
    return (
        <footer style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginTop: '10px',
            borderTop: '2px solid var(--pip-green)',
            paddingTop: '5px',
            fontSize: '0.9rem'
        }}>
            <div style={{ display: 'flex', gap: '15px' }}>
                <span style={{ background: 'var(--pip-green)', color: 'black', padding: '0 5px' }}>TAB</span> SELECT
            </div>
            <div>
                PIP-BOY 3000
            </div>
        </footer>
    )
}

export default Footer
