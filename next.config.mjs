/** @type {import('next').NextConfig} */
const nextConfig = {
  // sanitize-html is a CommonJS package with dynamic requires. Bundling it into
  // the serverless function trips Vercel's dependency tracing (the blog post
  // page 500s in prod while working locally). Keeping it external forces Next to
  // include the real package in the function bundle.
  serverExternalPackages: ["sanitize-html"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "qitpqqkldwjwhehyixre.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
    ],
  },
};

export default nextConfig;
