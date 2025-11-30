import React from 'react'

const MapScreen = () => {
    const projects = [
        {
            name: "BUDGETMATE",
            year: "2025",
            desc: "ASP.NET Core MVC app for personal finance tracking.",
            link: "https://judecabodil22.github.io/BudgetMate/",
            repo: "https://github.com/judecabodil22/BudgetMate"
        },
        {
            name: "RECIPE FINDER",
            year: "2025",
            desc: "Recipe finder application with Filipino dishes.",
            link: "https://judecabodil22.github.io/recipe_finder_pipboy/",
            repo: "https://github.com/judecabodil22/recipe_finder_pipboy"
        },
        {
            name: "BIYAHE BOSS",
            year: "2025-PRESENT",
            desc: "2D driving game built in GDevelop focusing on PUV modernization."
        },
        {
            name: "ACE INVENTORY & MANAGEMENT SYSTEM",
            year: "2022",
            desc: "Resource tracking and allocation solution developed for Phoenix Group."
        },
        {
            name: "CAPSTONE PROJECTS",
            year: "2015-2018",
            desc: "Included a Financials System, EAT Travelling Tour, Restaurant Management System, and Student Info Systems."
        }
    ]

    return (
        <div style={{ height: '100%' }}>
            <h3 style={{ borderBottom: '2px solid var(--pip-green)', marginBottom: '15px' }}>(PROJECTS)</h3>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '15px' }}>
                {projects.map((project, index) => (
                    <div key={index} style={{
                        border: '1px dashed var(--pip-green)',
                        padding: '10px',
                        position: 'relative',
                        overflow: 'hidden'
                    }}>
                        <div style={{
                            position: 'absolute',
                            top: 0,
                            right: 0,
                            background: 'var(--pip-green)',
                            color: 'black',
                            padding: '2px 5px',
                            fontSize: '1rem'
                        }}>
                            side-projects
                        </div>
                        <h4 style={{ marginTop: '15px', marginBottom: '5px' }}>{project.name}</h4>
                        <span style={{ fontSize: '1rem', color: 'var(--pip-green-dim)' }}>[{project.year}]</span>
                        <p style={{ marginTop: '5px', fontSize: '1.2rem' }}>{project.desc}</p>
                        {project.link && (
                            <div style={{ marginTop: '10px', display: 'flex', gap: '15px' }}>
                                <a href={project.link} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--pip-green)', textDecoration: 'none', border: '1px solid var(--pip-green)', padding: '2px 5px' }}>VISIT SITE</a>
                                <a href={project.repo} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--pip-green)', textDecoration: 'none', border: '1px solid var(--pip-green)', padding: '2px 5px' }}>REPO</a>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    )
}

export default MapScreen
