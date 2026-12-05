export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || '';
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';
export const apiVersion = '2025-10-01';

// The site falls back to built-in content until a project id is set.
export const isSanityConfigured = Boolean(projectId);
