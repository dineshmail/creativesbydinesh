const repositoryName = process.env.GITHUB_REPOSITORY?.split('/')[1] || '';
const isUserOrOrganizationSite = repositoryName.endsWith('.github.io');
const basePath = process.env.GITHUB_ACTIONS === 'true' && repositoryName && !isUserOrOrganizationSite
  ? `/${repositoryName}`
  : '';

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  basePath,
};

module.exports = nextConfig;
