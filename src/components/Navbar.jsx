import React from 'react'

const Navbar = ({ activeTab, setActiveTab }) => {
    const tabs = ['ABOUT', 'SKILLS', 'EXPERIENCE', 'PROJECTS', 'EDUCATION']

    return (
        <nav style={{
            display: 'flex',
            justifyContent: 'space-around',
            marginBottom: '10px',
            borderBottom: '1px solid var(--pip-green-dim)'
        }}>
            {tabs.map(tab => (
                <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    style={{
                        background: 'transparent',
                        border: 'none',
                        color: activeTab === tab ? 'var(--pip-green)' : 'var(--pip-green-dim)',
                        fontFamily: 'inherit',
                        fontSize: '1.2rem',
                        cursor: 'pointer',
                        padding: '5px 10px',
                        textShadow: activeTab === tab ? '0 0 8px var(--pip-green)' : 'none',
                        borderBottom: activeTab === tab ? '2px solid var(--pip-green)' : '2px solid transparent'
                    }}
                >
                    {tab}
                </button>
            ))}
        </nav>
    )
}

export default Navbar
