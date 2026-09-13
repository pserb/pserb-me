import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	/* config options here */
	images: {
		remotePatterns: [
			{
				protocol: "https",
				hostname: "cdn.sanity.io",
			},
		],
	},
	// Vision/presentation pull in jsdom; keep it out of the studio serverless bundle.
	serverExternalPackages: ["jsdom", "isomorphic-dompurify"],
};

export default nextConfig;
