export const SITE_URL = 'https://portfolio-sand-mu-47.vercel.app';
export const SITE_NAME = 'Karthikeyan Portfolio';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`;

export const buildCanonicalUrl = (path = '/') => {
    if (!path || path === '/') return `${SITE_URL}/`;
    const normalized = path.startsWith('/') ? path : `/${path}`;
    return `${SITE_URL}${normalized.replace(/\/+$/, '')}`;
};

export const personSchema = {
    '@type': 'Person',
    '@id': `${SITE_URL}/#person`,
    name: 'Karthikeyan',
    url: `${SITE_URL}/`,
    image: DEFAULT_OG_IMAGE,
    jobTitle: 'Data Analyst, SQL & Power BI Developer',
    description:
        'Aspiring Data Analyst, Business Intelligence Analyst, SQL Developer, and Power BI Developer specializing in SQL, Python, Pandas, NumPy, Power BI, DAX, and Excel.',
    email: 'mailto:karthikeyansivakumar27@gmail.com',
    alumniOf: {
        '@type': 'CollegeOrUniversity',
        name: 'Jeppiaar Institute of Technology'
    },
    knowsAbout: [
        'Data Analysis',
        'Business Intelligence',
        'SQL',
        'MySQL',
        'Python',
        'Pandas',
        'NumPy',
        'Power BI',
        'DAX',
        'Data Modeling',
        'Data Visualization',
        'Exploratory Data Analysis',
        'Microsoft Excel',
        'AWS'
    ],
    sameAs: [
        'https://github.com/karthikeyan272006',
        'https://www.linkedin.com/in/karthikeyans272006'
    ]
};

export const websiteSchema = {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: SITE_NAME,
    description:
        'Karthikeyan Data Analyst Portfolio featuring SQL analytics, Python data analytics projects, and interactive Power BI dashboards.',
    inLanguage: 'en',
    publisher: {
        '@id': `${SITE_URL}/#person`
    }
};

export const buildBreadcrumbSchema = (items = []) => ({
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: item.name,
        item: buildCanonicalUrl(item.path)
    }))
});

export const buildSchemaGraph = (extraNodes = []) => ({
    '@context': 'https://schema.org',
    '@graph': [personSchema, websiteSchema, ...extraNodes]
});
