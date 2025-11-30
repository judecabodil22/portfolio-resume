import React from 'react'

const RadioScreen = () => {
    const education = [
        {
            school: "Polytechnic University of the Philippines",
            degree: "Bachelor’s Degree in Information Technology",
            year: "Jun 2014 - March 2018"
        },
        {
            school: "Sto. Cristo National High School",
            degree: "High School",
            year: "2010 - 2014"
        },
        {
            school: "Sto. Cristo Elementary School",
            degree: "Elementary",
            year: "2004 - 2010"
        }
    ]

    const certs = [
        "Cybersecurity Specialization (Google)",
        "AWS Fundamentals (AWS)",
        "IT Support Professional (Google)",
        "AZ-900 Azure Fundamentals (Microsoft)",
        "Foundational C# (Microsoft)",
        "Dell Client Foundations",
        "IBM Cybersecurity Courses",
        "freeCodeCamp JavaScript & Web Design"
    ]

    const achievements = [
        "Best Thesis Awardee (2018): Facial Recognition Effectiveness Study",
        "Recognition (2018): Image Enhancement for Forensics",
        "Member: Commonwealth Information Technology Society (2014-Present)"
    ]

    return (
        <div style={{ height: '100%' }}>
            <h3 style={{ borderBottom: '2px solid var(--pip-green)', marginBottom: '15px' }}>(EDUCATION & CERTS)</h3>

            <div style={{ marginBottom: '20px' }}>
                <h4 style={{ color: 'var(--pip-green-dim)', marginBottom: '10px' }}>EDUCATION</h4>
                {education.map((edu, index) => (
                    <div key={index} style={{ marginBottom: '10px', paddingLeft: '10px', borderLeft: '2px solid var(--pip-green-dim)' }}>
                        <div style={{ fontWeight: 'bold' }}>{edu.school}</div>
                        <div>{edu.degree}</div>
                        <div style={{ fontSize: '1rem', color: 'var(--pip-green-dim)' }}>{edu.year}</div>
                    </div>
                ))}
            </div>

            <div style={{ marginBottom: '20px' }}>
                <h4 style={{ color: 'var(--pip-green-dim)', marginBottom: '10px' }}>CERTIFICATIONS</h4>
                <ul style={{ listStyle: 'none', paddingLeft: '10px' }}>
                    {certs.map((cert, index) => (
                        <li key={index} style={{ marginBottom: '5px', fontSize: '1.2rem' }}>
                            (( {cert} ))
                        </li>
                    ))}
                </ul>
            </div>

            <div>
                <h4 style={{ color: 'var(--pip-green-dim)', marginBottom: '10px' }}>ACHIEVEMENTS</h4>
                <ul style={{ listStyle: 'none', paddingLeft: '10px' }}>
                    {achievements.map((ach, index) => (
                        <li key={index} style={{ marginBottom: '5px', fontSize: '1.2rem' }}>
                            ★ {ach}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}

export default RadioScreen
