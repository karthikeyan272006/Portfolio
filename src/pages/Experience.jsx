import React from 'react';
import { experienceData } from '../data/experience';
import { Timeline } from '../components/Timeline';
import { SeoHead } from '../components/SeoHead';

export const Experience = () => {
    return (
        <>
            <SeoHead
                title="Work Experience | Karthikeyan Data Analyst & Team Lead"
                description="Review Karthikeyan's work experience including Data Analyst Intern at KONE Elevator India Pvt. Ltd (Power Automate, SharePoint, reporting) and Team Lead experience."
                keywords="Karthikeyan Data Analyst, Karthikeyan Experience, KONE Elevator Data Analyst Intern, Business Intelligence Analyst, Karthikeyan Portfolio"
                path="/experience"
                breadcrumbs={[
                    { name: 'Home', path: '/' },
                    { name: 'Experience', path: '/experience' }
                ]}
            />
            <div className="experience-page container" style={{ padding: '3rem 1.5rem' }}>
                <div className="section-header">
                    <span className="section-subtitle">Career History</span>
                    <h1 className="section-title">Work Experience</h1>
                    <p className="section-description">
                        Professional experience in data analytics, reporting, workflow automation, and database-driven project leadership.
                    </p>
                </div>

                <Timeline items={experienceData} type="experience" />
            </div>
        </>
    );
};


