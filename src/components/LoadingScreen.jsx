import React, { useState, useEffect } from 'react'

const LoadingScreen = ({ onComplete }) => {
    const [lines, setLines] = useState([])
    const [progress, setProgress] = useState(0)

    const bootText = [
        "*** BLACK MESA LABORATORIES (TM) TERMLINK PROTOCOL ***",
        "Initializing Server...",
        "Checking Memory... 64KB OK",
        "Loading BIOS... v2.0.77",
        "Verifying User Credentials...",
        "Access Granted.",
        "System Status: ONLINE",
        "Establishing Secure Connection...",
        "Downloading Portfolio Data...",
        "Rendering Interface..."
    ]

    useEffect(() => {
        let currentLine = 0

        // Text typing effect
        const textInterval = setInterval(() => {
            if (currentLine < bootText.length) {
                setLines(prev => [...prev, bootText[currentLine]])
                currentLine++
            } else {
                clearInterval(textInterval)
            }
        }, 400) // Speed of new lines appearing

        // Progress bar effect
        const progressInterval = setInterval(() => {
            setProgress(prev => {
                if (prev >= 100) {
                    clearInterval(progressInterval)
                    setTimeout(onComplete, 800) // Wait a bit before finishing
                    return 100
                }
                return prev + 2 // Speed of progress bar
            })
        }, 50)

        return () => {
            clearInterval(textInterval)
            clearInterval(progressInterval)
        }
    }, [onComplete])

    return (
        <div style={{
            width: '100vw',
            height: '100vh',
            backgroundColor: '#000',
            color: 'var(--pip-green)',
            fontFamily: 'VT323, monospace',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-start',
            alignItems: 'flex-start',
            padding: '40px',
            zIndex: 10000,
            position: 'fixed',
            top: 0,
            left: 0
        }}>
            <div className="crt-overlay"></div>
            <div className="scanline"></div>

            <div style={{ marginBottom: '20px', width: '100%', textAlign: 'center' }}>
                <h1 style={{ textShadow: '0 0 10px var(--pip-green)' }}>PIP-OS(R) V7.1.0.8</h1>
                <p style={{ fontSize: '1.2rem' }}>COPYRIGHT 2077 BLACK MESA LABORATORIES</p>
            </div>

            <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '5px',
                width: '100%',
                flex: 1,
                overflow: 'hidden'
            }}>
                {lines.map((line, index) => (
                    <div key={index} style={{
                        animation: 'fadeIn 0.1s ease-in',
                        textShadow: '0 0 5px var(--pip-green-dim)'
                    }}>
                        {'>'} {line}
                    </div>
                ))}
                <div style={{ animation: 'blink 1s infinite' }}>_</div>
            </div>

            <div style={{ width: '100%', marginTop: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                    <span>LOADING ASSETS...</span>
                    <span>{progress}%</span>
                </div>
                <div style={{
                    width: '100%',
                    height: '20px',
                    border: '2px solid var(--pip-green)',
                    padding: '2px'
                }}>
                    <div style={{
                        width: `${progress}%`,
                        height: '100%',
                        backgroundColor: 'var(--pip-green)',
                        boxShadow: '0 0 10px var(--pip-green)'
                    }}></div>
                </div>
            </div>

            <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
        </div>
    )
}

export default LoadingScreen
