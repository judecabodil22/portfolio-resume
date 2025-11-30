import React from 'react'
import profilePic from '../assets/picture.jpg'

const StatScreen = () => {
    return (
        <div style={{ display: 'flex', gap: '20px', height: '100%' }}>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', borderRight: '1px solid var(--pip-green-dim)' }}>
                <div style={{
                    width: '200px',
                    height: '200px',
                    border: '2px solid var(--pip-green)',
                    marginBottom: '20px',
                    boxShadow: '0 0 10px var(--pip-green-dim)',
                    overflow: 'hidden',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center'
                }}>
                    <img
                        src={profilePic}
                        alt="Justin Jude Cabodil"
                        style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            filter: 'grayscale(100%) sepia(100%) hue-rotate(50deg) saturate(500%) contrast(1.2)'
                        }}
                    />
                </div>
                <h2 style={{ textAlign: 'center', marginBottom: '10px' }}>JUSTIN JUDE CABODIL</h2>
                <p style={{ textAlign: 'center', fontSize: '0.9rem', color: 'var(--pip-green-dim)' }}>Software & Systems Engineer</p>
                <p style={{ textAlign: 'center', fontSize: '0.9rem', color: 'var(--pip-green-dim)' }}>SOC Analyst Aspirant</p>
            </div>

            <div style={{ flex: 2, paddingLeft: '10px', overflowY: 'auto' }}>
                <h3 style={{ borderBottom: '1px solid var(--pip-green)', marginBottom: '10px' }}>ABOUT ME</h3>
                <p style={{ marginBottom: '15px', lineHeight: '1.4' }}>
                    I am a Systems Engineer and Full-Stack Developer with hands-on experience in infrastructure operations, managed services,
                    and cloud environments, primarily using AWS. I have a strong background in on-premise data center troubleshooting, remote
                    server management across Windows and Linux systems, and web or IoT application development.
                </p>
                <p style={{ marginBottom: '15px', lineHeight: '1.4' }}>
                    I’m also continuing to grow my skills in cybersecurity, focusing on penetration testing fundamentals and system hardening practices.
                    I’m open to opportunities in systems engineering, software development, cybersecurity, or technical support where I can apply my
                    technical expertise, analytical mindset, and commitment to delivering dependable results.
                </p>

                <h3 style={{ borderBottom: '1px solid var(--pip-green)', marginBottom: '10px', marginTop: '20px' }}>CONTACT</h3>
                <ul style={{ listStyle: 'none' }}>
                    <li>PH: +63 945 322 6240</li>
                    <li>EMAIL: jcabodil.personal@gmail.com</li>
                    <li>LINKEDIN: www.linkedin.com/in/jcabodil/</li>
                </ul>
            </div>
        </div>
    )
}

export default StatScreen
