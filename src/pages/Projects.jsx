import React from 'react';
import { ProjectGrid } from '../components/ProjectGrid';
import { SeoHead } from '../components/SeoHead';
import { SITE_URL } from '../data/seo';

export const Projects = () => {
    return (
        <>
            <SeoHead
                title="Data Analytics & Power BI Dashboard Projects | Karthikeyan Portfolio"
                description="Browse Karthikeyan's Data Visualization Portfolio featuring Power BI dashboard projects, SQL projects for data analysts, and Python data analytics case studies."
                keywords="Power BI Dashboard Projects, SQL Projects for Data Analysts, Python Data Analytics Projects, Data Visualization Portfolio, Karthikeyan Portfolio"
                path="/projects"
                breadcrumbs={[
                    { name: 'Home', path: '/' },
                    { name: 'Projects', path: '/projects' }
                ]}
                schemaNodes={[
                    {
                        '@type': 'CollectionPage',
                        '@id': `${SITE_URL}/projects#collection`,
                        url: `${SITE_URL}/projects`,
                        name: 'Data Analytics & Power BI Dashboard Projects | Karthikeyan Portfolio',
                        author: { '@id': `${SITE_URL}/#person` }
                    }
                ]}
            />
            <div className="projects-page container" style={{ padding: '3rem 1.5rem' }}>
                <div className="section-header">
                    <span className="section-subtitle">Portfolio Showcase</span>
                    <h1 className="section-title">Data &amp; BI Projects</h1>
                    <p className="section-description">
                        Real-world analytical projects — Power BI dashboard projects, SQL investigations, and Python data analytics notebooks — organized by category.
                    </p>
                </div>

                <ProjectGrid />
            </div>
        </>
    );
};
