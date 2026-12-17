import React from 'react';
import { certificationsData } from '../data/certifications';
import { CertificationCard } from '../components/CertificationCard';
import { SeoHead } from '../components/SeoHead';

export const Certifications = () => {
    return (
        <>
            <SeoHead
                title="Certifications | Karthikeyan Data Analytics & Power BI Credentials"
                description="Verified certifications earned by Karthikeyan in Data Analytics, SQL, Python EDA, Power BI, DAX formulas, and KONE Elevator Data Analytics Internship."
                keywords="Karthikeyan Certifications, Power BI Certificate, Data Analytics Certificate, Karthikeyan Power BI Developer, Karthikeyan Data Analyst"
                path="/certifications"
                breadcrumbs={[
                    { name: 'Home', path: '/' },
                    { name: 'Certifications', path: '/certifications' }
                ]}
            />
            <div className="certifications-page container" style={{ padding: '3rem 1.5rem' }}>
                <div className="section-header">
                    <span className="section-subtitle">Credentials</span>
                    <h1 className="section-title">Certifications</h1>
                    <p className="section-description">
                        Verified professional certifications in Data Analytics, SQL, Python EDA, and Power BI dashboard development.
                    </p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem', maxWidth: '900px', margin: '0 auto' }}>
                    {certificationsData.map((cert) => (
                        <CertificationCard key={cert.id} cert={cert} />
                    ))}
                </div>
            </div>
        </>
    );
};
