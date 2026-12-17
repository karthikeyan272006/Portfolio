import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, FolderKanban } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';

export const NotFound = () => {
    const location = useLocation();

    return (
        <>
            <SeoHead
                title="Page Not Found | Karthikeyan Portfolio"
                description="The requested page could not be found on Karthikeyan's Data Analyst Portfolio."
                path={location.pathname}
                robots="noindex, follow"
                breadcrumbs={[{ name: 'Home', path: '/' }]}
            />
            <div className="container" style={{ padding: '5rem 1.5rem', textAlign: 'center', maxWidth: '640px' }}>
                <span className="section-subtitle">404</span>
                <h1 className="section-title">Page Not Found</h1>
                <p className="section-description" style={{ marginBottom: '2rem' }}>
                    The page you requested does not exist. Explore Karthikeyan&apos;s portfolio or browse Data Analytics and Power BI projects below.
                </p>
                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                    <Link to="/" className="btn btn-primary">
                        <ArrowLeft size={16} /> Back to Home
                    </Link>
                    <Link to="/projects" className="btn btn-secondary">
                        <FolderKanban size={16} /> View Projects
                    </Link>
                </div>
            </div>
        </>
    );
};
