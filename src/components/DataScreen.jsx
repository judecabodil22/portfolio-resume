import React from 'react'

const DataScreen = () => {
    const jobs = [
        {
            company: "Caelum Pacific Corporation",
            role: "Systems Engineer",
            period: "Oct 12 2022 - Oct 12 2024",
            details: [
                "Directed on-site engineers for hardware troubleshooting, cable replacements, and switch port analysis.",
                "Performed Root Cause Analysis (RCA) using iDRAC logs; managed Dell support cases and replacements.",
                "Resolved Level 1 and Level 2 AWS and infra escalations using documentation and scripts.",
                "Managed remote Windows/Linux servers and monitored via CloudWatch.",
                "Streamlined hardware workflows to reduce downtime."
            ]
        },
        {
            company: "Phoenix Group of Companies",
            role: "Digital Innovation / Coding Specialist",
            period: "Dec 2018 - Oct 12 2022",
            details: [
                "Designed coding and robotics curriculum for youth and professionals.",
                "Developed IoT solutions including smart locks, head counters, and watering systems.",
                "Created learning tools using Scratch, MIT App Inventor, and GDevelop."
            ]
        }
    ]

    return (
        <div style={{ height: '100%' }}>
            <h3 style={{ borderBottom: '2px solid var(--pip-green)', marginBottom: '15px' }}>DATA (EXPERIENCE)</h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {jobs.map((job, index) => (
                    <div key={index} style={{ border: '1px solid var(--pip-green-dim)', padding: '10px', background: 'rgba(0, 20, 0, 0.3)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                            <span style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>{job.role}</span>
                            <span style={{ color: 'var(--pip-green-dim)' }}>{job.period}</span>
                        </div>
                        <div style={{ marginBottom: '10px', fontStyle: 'italic' }}>{job.company}</div>
                        <ul style={{ listStyle: 'none', paddingLeft: '10px' }}>
                            {job.details.map((detail, i) => (
                                <li key={i} style={{ marginBottom: '5px', fontSize: '1.2rem', display: 'flex' }}>
                                    <span style={{ marginRight: '10px' }}>&gt;</span>
                                    <span>{detail}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default DataScreen
