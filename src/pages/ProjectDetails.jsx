import React, { useState } from 'react';
import { useParams, Link, useLocation } from 'react-router-dom';
import { getProjectById } from '../data/projects';
import { personalData } from '../data/personal';
import { SeoHead } from '../components/SeoHead';
import { SITE_URL, DEFAULT_OG_IMAGE } from '../data/seo';

import {
    ArrowLeft,
    Github,
    ExternalLink,
    CheckCircle,
    TrendingUp,
    Database,
    Filter,
    BarChart2,
    PieChart,
    Lightbulb,
    Award,
    BarChart3,
    Code2,
    Download,
    Send,
    X,
    Mail,
    User,
    MessageSquare,
    ShieldCheck,
    Lock,
    FolderDown,
    FileSpreadsheet
} from 'lucide-react';

/* ─── Download Request Modal ─────────────────────────────────────────── */
const DownloadRequestModal = ({ project, onClose }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [sent, setSent] = useState(false);

    const handleSend = () => {
        if (!name.trim() || !email.trim()) return;

        const subject = encodeURIComponent(
            `[Download Request] ${project.title} - Portfolio`
        );
        const body = encodeURIComponent(
            `Hi Karthikeyan,\n\nI would like to download / receive the project files for:\n\n` +
            `Project: ${project.title}\n` +
            `Category: ${project.category}\n\n` +
            `--- Requester Details ---\n` +
            `Name: ${name}\n` +
            `Email: ${email}\n\n` +
            `Message:\n${message || 'No additional message.'}\n\n` +
            `Please send the files at your earliest convenience.\n\nThank you!`
        );

        window.open(
            `mailto:${personalData.socials.email}?subject=${subject}&body=${body}`,
            '_blank'
        );
        setSent(true);
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div
                className="modal-box"
                onClick={e => e.stopPropagation()}
                role="dialog"
                aria-modal="true"
                aria-label="Download Request"
            >
                {/* Modal Header */}
                <div className="modal-header">
                    <div className="modal-header-icon">
                        <Download size={20} />
                    </div>
                    <div>
                        <h2 className="modal-title">Request Project Files</h2>
                        <p className="modal-subtitle">
                            Fill in your details — Karthikeyan will receive your request via email.
                        </p>
                    </div>
                    <button className="modal-close-btn" onClick={onClose} aria-label="Close">
                        <X size={18} />
                    </button>
                </div>

                {sent ? (
                    <div className="modal-success">
                        <div className="modal-success-icon">✅</div>
                        <h3>Request Sent!</h3>
                        <p>
                            Your email client has opened with the request pre-filled.
                            Please send it to complete your download request.
                        </p>
                        <button className="btn btn-primary" onClick={onClose}>
                            Close
                        </button>
                    </div>
                ) : (
                    <>
                        <div className="modal-project-badge">
                            📊 {project.title}
                        </div>

                        <div className="modal-form">
                            <div className="modal-field">
                                <label htmlFor="req-name">
                                    <User size={14} /> Your Name *
                                </label>
                                <input
                                    id="req-name"
                                    type="text"
                                    placeholder="e.g. Priya Sharma"
                                    value={name}
                                    onChange={e => setName(e.target.value)}
                                />
                            </div>
                            <div className="modal-field">
                                <label htmlFor="req-email">
                                    <Mail size={14} /> Your Email *
                                </label>
                                <input
                                    id="req-email"
                                    type="email"
                                    placeholder="e.g. priya@example.com"
                                    value={email}
                                    onChange={e => setEmail(e.target.value)}
                                />
                            </div>
                            <div className="modal-field">
                                <label htmlFor="req-message">
                                    <MessageSquare size={14} /> Message (optional)
                                </label>
                                <textarea
                                    id="req-message"
                                    placeholder="Why do you need this project? Any specific files?"
                                    value={message}
                                    onChange={e => setMessage(e.target.value)}
                                    rows={3}
                                />
                            </div>
                        </div>

                        <div className="modal-footer">
                            <button className="btn btn-secondary" onClick={onClose}>
                                Cancel
                            </button>
                            <button
                                className="btn btn-download"
                                onClick={handleSend}
                                disabled={!name.trim() || !email.trim()}
                            >
                                <Send size={15} /> Send Request
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

/* ─── Power BI Viewer Modal ──────────────────────────────────────────── */
const PowerBIModal = ({ project, onClose }) => {
    return (
        <div className="modal-overlay" onClick={onClose}>
            <div
                className="powerbi-modal-box"
                onClick={e => e.stopPropagation()}
                role="dialog"
                aria-modal="true"
                aria-label="Power BI Dashboard"
            >
                <div className="modal-header">
                    <div className="modal-header-icon powerbi-icon">
                        <BarChart3 size={20} />
                    </div>
                    <div>
                        <h2 className="modal-title">{project.title}</h2>
                        <p className="modal-subtitle">Power BI Interactive Dashboard</p>
                    </div>
                    <button className="modal-close-btn" onClick={onClose} aria-label="Close">
                        <X size={18} />
                    </button>
                </div>

                {project.powerbiLink ? (
                    <div className="powerbi-frame-wrap">
                        <iframe
                            title={project.title}
                            src={project.powerbiLink}
                            frameBorder="0"
                            allowFullScreen
                            className="powerbi-iframe"
                        />
                    </div>
                ) : (
                    <div className="powerbi-placeholder" style={{ padding: '2rem 1.5rem', textAlign: 'center' }}>
                        <div style={{ marginBottom: '1.25rem' }}>
                            <img
                                src={project.image || "/project/blinkit-sales-performance/blinkit-power-bi-sales-dashboard.jpg"}
                                alt={`${project.title} preview`}
                                width={855}
                                height={482}
                                loading="lazy"
                                decoding="async"
                                style={{
                                    maxWidth: '100%',
                                    maxHeight: '320px',
                                    margin: '0 auto',
                                    borderRadius: 'var(--radius-md)',
                                    border: '1px solid var(--border-color)',
                                    boxShadow: 'var(--shadow-md)',
                                    objectFit: 'cover'
                                }}
                            />
                        </div>

                        <h3 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
                            Power BI Dashboard Preview
                        </h3>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.925rem', maxWidth: '600px', margin: '0 auto 1.25rem auto' }}>
                            You can view the full dashboard screenshot above, download the raw <strong>.pbix file</strong> from GitHub, or paste your Power BI <strong>Publish to Web</strong> link into <code>src/data/projects.js</code> for live web interaction.
                        </p>

                        <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
                            <a
                                href={project.codeLink || "https://github.com/karthikeyan272006/data_analysis_project"}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-primary btn-sm"
                            >
                                <Github size={15} /> View .pbix &amp; Data on GitHub
                            </a>
                            <a
                                href={project.downloadUrl || "https://github.com/karthikeyan272006/data_analysis_project/archive/refs/heads/main.zip"}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-secondary btn-sm"
                            >
                                <FolderDown size={15} /> Download Project Folder
                            </a>
                        </div>

                        <div
                            style={{
                                textAlign: 'left',
                                backgroundColor: 'var(--bg-tertiary)',
                                padding: '1rem 1.25rem',
                                borderRadius: 'var(--radius-md)',
                                border: '1px solid var(--border-color)',
                                fontSize: '0.85rem'
                            }}
                        >
                            <strong style={{ color: 'var(--text-primary)' }}>💡 How to enable Live Web View inside this modal:</strong>
                            <ol className="powerbi-steps" style={{ marginTop: '0.4rem', paddingLeft: '1.25rem', color: 'var(--text-secondary)' }}>
                                <li>Open your report in Power BI Desktop / Service</li>
                                <li>Go to <strong>File → Publish to web (public)</strong></li>
                                <li>Copy the <strong>embed URL</strong> (iframe src)</li>
                                <li>Paste it into <code>src/data/projects.js → powerbiLink</code></li>
                            </ol>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

/* ─── Main ProjectDetails Page ───────────────────────────────────────── */
export const ProjectDetails = () => {
    const { id } = useParams();
    const location = useLocation();
    const searchParams = new URLSearchParams(location.search);
    const autoDashboard = searchParams.get('dashboard') === 'true' || location.state?.openDashboard;

    const project = getProjectById(id);
    const [showDownloadModal, setShowDownloadModal] = useState(false);
    const [showPowerBIModal, setShowPowerBIModal] = useState(Boolean(autoDashboard));


    if (!project) {
        return (
            <>
                <SeoHead
                    title="Project Not Found | Karthikeyan Portfolio"
                    description="The requested data analytics project could not be found in Karthikeyan's portfolio."
                    path={location.pathname}
                    robots="noindex, follow"
                    breadcrumbs={[
                        { name: 'Home', path: '/' },
                        { name: 'Projects', path: '/projects' }
                    ]}
                />
                <div className="container" style={{ padding: '5rem 1.5rem', textAlign: 'center' }}>
                    <h1>Project Not Found</h1>
                    <p style={{ margin: '1rem 0 2rem 0', color: 'var(--text-secondary)' }}>
                        The requested project could not be located.
                    </p>
                    <Link to="/projects" className="btn btn-primary">
                        <ArrowLeft size={16} /> Back to Projects Grid
                    </Link>
                </div>
            </>
        );
    }

    const {
        title,
        category,
        description,
        tools = [],
        github,
        demo,
        powerbiLink,
        codeLink,
        objective,
        businessProblem,
        dataset,
        methodology = [],
        dataCleaning,
        analysis,
        visualizations = [],
        insights = [],
        recommendations = []
    } = project;

    const isPowerBI = category === 'Power BI';
    const projectPath = `/projects/${project.id}`;
    const projectImageUrl = project.image
        ? (project.image.startsWith('http') ? project.image : `${SITE_URL}${project.image}`)
        : DEFAULT_OG_IMAGE;

    return (
        <>
            <SeoHead
                title={`${title} | Karthikeyan ${category || 'Data Analytics'} Project`}
                description={description}
                keywords={`${title}, ${tools.join(', ')}, Karthikeyan Portfolio, Karthikeyan Data Analyst, Power BI Dashboard Projects`}
                path={projectPath}
                ogType="article"
                ogImage={projectImageUrl}
                ogImageAlt={`${title} - ${category} project by Karthikeyan`}
                breadcrumbs={[
                    { name: 'Home', path: '/' },
                    { name: 'Projects', path: '/projects' },
                    { name: title, path: projectPath }
                ]}
                schemaNodes={[
                    {
                        '@type': 'CreativeWork',
                        '@id': `${SITE_URL}${projectPath}#project`,
                        name: title,
                        description: description,
                        url: `${SITE_URL}${projectPath}`,
                        image: projectImageUrl,
                        keywords: tools.join(', '),
                        author: { '@id': `${SITE_URL}/#person` }
                    }
                ]}
            />
            <div className="project-details-page container" style={{ padding: '3rem 1.5rem' }}>
                {/* Top Back Link */}
                <Link to="/projects" className="back-link">
                    <ArrowLeft size={16} /> Back to All Projects
                </Link>

                {/* Header Block */}
                <div className="project-detail-header">
                    <span className="section-subtitle">{category || 'Data Analytics'}</span>
                    <h1 className="project-detail-title">{title}</h1>
                    <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                        {description}
                    </p>

                    {/* Meta Bar: Tools & Action Buttons */}
                    <div className="project-meta-bar">
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', flexGrow: 1 }}>
                            {tools.map((t, idx) => (
                                <span key={idx} className="tech-tag" style={{ fontSize: '0.85rem' }}>
                                    {t}
                                </span>
                            ))}
                        </div>

                        {/* ─── Primary Action Buttons ─── */}
                        <div className="project-action-buttons" style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', alignItems: 'center' }}>
                            {/* View Dashboard (Power BI) */}
                            {isPowerBI && (
                                <button
                                    id="btn-view-dashboard"
                                    className="btn btn-powerbi"
                                    onClick={() => setShowPowerBIModal(true)}
                                    title="View live Power BI interactive dashboard"
                                >
                                    <BarChart3 size={16} />
                                    View Dashboard
                                </button>
                            )}

                            {/* View Code on GitHub */}
                            {(codeLink || github) && (
                                <a
                                    id="btn-view-code"
                                    href={codeLink || github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn btn-code"
                                    title="View project source files on GitHub (Read-Only access)"
                                >
                                    <Github size={16} />
                                    View Code (GitHub)
                                </a>
                            )}

                            {/* Download Folder from GitHub */}
                            {(project.downloadUrl || codeLink || github) && (
                                <a
                                    id="btn-download-folder"
                                    href={project.downloadUrl || codeLink || github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn btn-secondary"
                                    style={{ borderColor: 'var(--accent-border)' }}
                                    title="Download folder / zip from GitHub"
                                >
                                    <FolderDown size={16} style={{ color: 'var(--accent-primary)' }} />
                                    Download Folder
                                </a>
                            )}

                            {/* Request Download */}
                            <button
                                id="btn-request-download"
                                className="btn btn-download-req"
                                onClick={() => setShowDownloadModal(true)}
                                title="Request project files directly via email"
                            >
                                <Download size={16} />
                                Request Files
                            </button>
                        </div>
                    </div>
                </div>

                {/* ─── GitHub Public Access & Security Guarantee Banner ─── */}
                <div
                    className="github-security-banner"
                    style={{
                        padding: '1.25rem 1.5rem',
                        marginBottom: '2.5rem',
                        borderRadius: 'var(--radius-lg)',
                        background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.08), rgba(99, 102, 241, 0.05))',
                        border: '1px solid var(--accent-border)',
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '1rem'
                    }}
                >
                    <div
                        style={{
                            width: '42px',
                            height: '42px',
                            borderRadius: 'var(--radius-md)',
                            backgroundColor: 'var(--accent-subtle)',
                            color: 'var(--accent-primary)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0,
                            marginTop: '0.2rem'
                        }}
                    >
                        <ShieldCheck size={24} />
                    </div>
                    <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
                            <h2 style={{ fontSize: '1rem', fontWeight: '700', color: 'var(--text-primary)', margin: 0 }}>
                                GitHub Data Access &amp; Security Guarantee
                            </h2>
                            <span
                                style={{
                                    fontSize: '0.725rem',
                                    fontWeight: '700',
                                    padding: '0.15rem 0.5rem',
                                    borderRadius: '999px',
                                    backgroundColor: 'rgba(16, 185, 129, 0.15)',
                                    color: '#10b981',
                                    border: '1px solid rgba(16, 185, 129, 0.3)'
                                }}
                            >
                                Read-Only Protected
                            </span>
                        </div>
                        <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', margin: 0, lineHeight: '1.5' }}>
                            <strong>View &amp; Download Access:</strong> Visitors can view all project files, datasets (Excel/CSV), and Power BI reports (<code>.pbix</code>) on GitHub and download the repository folder.
                            <br />
                            <strong>Security Protection:</strong> Public visitors <strong>cannot modify, edit, or delete</strong> any files in your GitHub repository — GitHub strictly enforces read-only access for non-owners.
                        </p>
                    </div>
                </div>

                {/* Project Workflow Methodology Flowchart */}
                <div style={{ marginBottom: '3rem' }}>
                    <h2 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '1rem', color: 'var(--text-primary)' }}>
                        Project Analytical Workflow
                    </h2>
                    <div className="methodology-flowchart">
                        {(methodology.length > 0
                            ? methodology
                            : ["Raw Data", "Data Cleaning", "Data Transformation", "Exploratory Data Analysis", "Data Analysis", "Dashboard", "Business Insights"]
                        ).map((step, idx, arr) => (
                            <React.Fragment key={idx}>
                                <div className="flow-step">
                                    <span>0{idx + 1}. {step}</span>
                                </div>
                                {idx < arr.length - 1 && <span className="flow-arrow">→</span>}
                            </React.Fragment>
                        ))}
                    </div>
                </div>

                {/* Core Project Details Sections */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem' }}>
                    {/* Business Problem & Objective */}
                    <div className="project-section-block">
                        <h2><TrendingUp size={20} style={{ color: 'var(--accent-primary)' }} /> Business Problem</h2>
                        <p>{businessProblem || "Business challenge statement describing the core operational friction or analytical objective."}</p>

                        <h2 style={{ marginTop: '1.75rem' }}><CheckCircle size={20} style={{ color: 'var(--accent-primary)' }} /> Analytical Objective</h2>
                        <p>{objective || "Key target deliverables and decision support goals of the analytical workflow."}</p>
                    </div>

                    {/* Dataset & Tools */}
                    <div className="project-section-block">
                        <h2><Database size={20} style={{ color: 'var(--accent-primary)' }} /> Dataset Architecture</h2>
                        <p>{dataset || "Dataset specifications, features, volume, and data sources utilized for analysis."}</p>
                    </div>

                    {/* Data Cleaning & Preprocessing */}
                    <div className="project-section-block">
                        <h2><Filter size={20} style={{ color: 'var(--accent-primary)' }} /> Data Cleaning & Preprocessing</h2>
                        <p>{dataCleaning || "Details on missing value handling, deduplication, data type casting, and schema standardization."}</p>
                    </div>

                    {/* Analytical Techniques */}
                    <div className="project-section-block">
                        <h2><BarChart2 size={20} style={{ color: 'var(--accent-primary)' }} /> Exploratory & Advanced Analysis</h2>
                        <p>{analysis || "Exploratory data analysis, SQL CTE queries, statistical calculations, and DAX metric formulation."}</p>
                    </div>

                    {/* Visualizations / Dashboard Gallery */}
                    {visualizations.length > 0 && (
                        <div className="project-section-block">
                            <h2><PieChart size={20} style={{ color: 'var(--accent-primary)' }} /> Dashboards & Visualizations</h2>
                            <div className="gallery-grid">
                                {visualizations.map((vis, idx) => (
                                    <div key={idx} className="gallery-item">
                                        <img
                                            src={vis.url}
                                            alt={`${vis.title} - ${vis.caption}`}
                                            width={855}
                                            height={482}
                                            loading="lazy"
                                            decoding="async"
                                            className="gallery-image"
                                        />
                                        <div className="gallery-caption">
                                            <strong>{vis.title}:</strong> {vis.caption}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Key Findings / Insights */}
                    {insights.length > 0 && (
                        <div className="project-section-block">
                            <h2><Lightbulb size={20} style={{ color: '#f59e0b' }} /> Key Analytical Insights</h2>
                            <div className="insights-grid">
                                {insights.map((insight, idx) => (
                                    <div key={idx} className="insight-card">
                                        📌 {insight}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Business Recommendations */}
                    {recommendations.length > 0 && (
                        <div className="project-section-block">
                            <h2><Award size={20} style={{ color: '#10b981' }} /> Strategic Business Recommendations</h2>
                            <div className="insights-grid">
                                {recommendations.map((rec, idx) => (
                                    <div key={idx} className="recommendation-card">
                                        💡 {rec}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Footer Navigation Back Button */}
                <div style={{ marginTop: '3rem', textAlign: 'center' }}>
                    <Link to="/projects" className="btn btn-secondary">
                        <ArrowLeft size={16} /> Return to Projects Grid
                    </Link>
                </div>
            </div >

            {/* Modals */}
            {
                showDownloadModal && (
                    <DownloadRequestModal
                        project={project}
                        onClose={() => setShowDownloadModal(false)}
                    />
                )
            }
            {
                showPowerBIModal && (
                    <PowerBIModal
                        project={project}
                        onClose={() => setShowPowerBIModal(false)}
                    />
                )
            }
        </>
    );
};
