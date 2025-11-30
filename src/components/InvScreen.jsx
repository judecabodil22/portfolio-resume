import React from 'react'

const InvScreen = () => {
    const skills = {
        "SYSTEMS & INFRA": [
            "Systems Engineering & InfraOps",
            "Datacenter Operations",
            "Incident Response & RCA",
            "Networking (VPNs, DNS, Firewalls)",
            "Active Directory & Group Policy",
            "CloudWatch Monitoring",
            "Advanced Troubleshooting"
        ],
        "DEVELOPMENT": [
            "Full-Stack (ReactJS, .NET C#, HTML/CSS)",
            "JavaScript (ES6+), jQuery, AJAX",
            "ASP.NET Core/MVC",
            "Shell Scripting (Bash, Linux)",
            "Block-based programming"
        ],
        "CYBERSECURITY": [
            "Cybersecurity Basics",
            "Penetration Testing Fundamentals",
            "Hashing & Encryption",
            "Metasploit, John the Ripper",
            "AD & GPO Management"
        ],
        "TOOLS & CLOUD": [
            "AWS (EC2, S3, CloudWatch)",
            "Windows Server, RDP",
            "MySQL, MS SQL, Entity Framework",
            "GitHub & Confluence",
            "PuTTY, Amazon Console"
        ]
    }

    return (
        <div style={{ height: '100%' }}>
            <h3 style={{ borderBottom: '2px solid var(--pip-green)', marginBottom: '15px' }}>(SKILLS)</h3>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                {Object.entries(skills).map(([category, items]) => (
                    <div key={category} style={{ marginBottom: '15px' }}>
                        <h4 style={{ color: 'var(--pip-green-dim)', marginBottom: '5px', borderBottom: '1px dashed var(--pip-green-dim)' }}>
                            {category}
                        </h4>
                        <ul style={{ listStyle: 'none', paddingLeft: '10px' }}>
                            {items.map((item, index) => (
                                <li key={index} style={{ marginBottom: '3px', fontSize: '1.2rem' }}>
                                    ■ {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default InvScreen
