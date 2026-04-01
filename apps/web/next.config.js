/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  transpilePackages: ['@repo/api', '@repo/db', '@repo/ui'],
};

export default nextConfig;
