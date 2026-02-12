const nextConfig = {
  output: 'export',
  assetPrefix: './',
  trailingSlash: true,
  basePath: '', 
  skipTrailingSlashRedirect: true, // 👈 prevents router confusion
};

export default nextConfig;
