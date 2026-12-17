import { useEffect } from 'react';
import {
    SITE_NAME,
    DEFAULT_OG_IMAGE,
    buildCanonicalUrl,
    buildBreadcrumbSchema,
    buildSchemaGraph
} from '../data/seo';

const upsertMetaTag = (attrName, attrValue, content) => {
    if (!content) return;
    let element = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
    if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attrName, attrValue);
        document.head.appendChild(element);
    }
    element.setAttribute('content', content);
};

const upsertCanonicalLink = (href) => {
    let link = document.head.querySelector('link[rel="canonical"]');
    if (!link) {
        link = document.createElement('link');
        link.setAttribute('rel', 'canonical');
        document.head.appendChild(link);
    }
    link.setAttribute('href', href);
};

const upsertJsonLd = (schemaData) => {
    const existing = document.head.querySelector('script[data-seo-schema="page"]');
    if (existing) {
        existing.textContent = JSON.stringify(schemaData);
        return;
    }
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.setAttribute('data-seo-schema', 'page');
    script.textContent = JSON.stringify(schemaData);
    document.head.appendChild(script);
};

export const SeoHead = ({
    title,
    description,
    keywords,
    path = '/',
    robots = 'index, follow',
    ogType = 'website',
    ogImage = DEFAULT_OG_IMAGE,
    ogImageAlt = 'Karthikeyan Portfolio - Data Analyst, SQL and Power BI Developer',
    breadcrumbs = [],
    schemaNodes = []
}) => {
    useEffect(() => {
        const canonicalUrl = buildCanonicalUrl(path);

        if (title) {
            document.title = title;
        }

        upsertMetaTag('name', 'description', description);
        if (keywords) {
            upsertMetaTag('name', 'keywords', keywords);
        }
        upsertMetaTag('name', 'robots', robots);
        upsertCanonicalLink(canonicalUrl);

        // Open Graph metadata
        upsertMetaTag('property', 'og:type', ogType);
        upsertMetaTag('property', 'og:site_name', SITE_NAME);
        upsertMetaTag('property', 'og:locale', 'en_US');
        upsertMetaTag('property', 'og:title', title);
        upsertMetaTag('property', 'og:description', description);
        upsertMetaTag('property', 'og:url', canonicalUrl);
        upsertMetaTag('property', 'og:image', ogImage);
        upsertMetaTag('property', 'og:image:alt', ogImageAlt);

        // Twitter Card metadata
        upsertMetaTag('name', 'twitter:card', 'summary_large_image');
        upsertMetaTag('name', 'twitter:title', title);
        upsertMetaTag('name', 'twitter:description', description);
        upsertMetaTag('name', 'twitter:image', ogImage);
        upsertMetaTag('name', 'twitter:image:alt', ogImageAlt);

        // Structured Data (JSON-LD)
        const extraNodes = [...schemaNodes];
        if (breadcrumbs.length > 0) {
            extraNodes.push(buildBreadcrumbSchema(breadcrumbs));
        }
        upsertJsonLd(buildSchemaGraph(extraNodes));
    }, [title, description, keywords, path, robots, ogType, ogImage, ogImageAlt, breadcrumbs, schemaNodes]);

    return null;
};
