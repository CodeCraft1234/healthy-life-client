/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        remotePatterns: [
            {
                protocol: "https",
                hostname: "i.ibb.co", // Specify the exact domain
                port: "", // No specific port needed
                pathname: "/**", // Allow all paths on this domain
            },
        ],
    },

    async redirects() {
        return [];
    },
};

export default nextConfig;
