import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // the sponsorship brochure has the committee's phone numbers in it, so keep PDFs out of search results
  async headers() {
    return [{ source: "/:file(.*\\.pdf)", headers: [{ key: "X-Robots-Tag", value: "noindex" }] }];
  },
  images: {
    // photos edited in Sanity
    remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io", pathname: "/images/**" }],
  },
};

export default nextConfig;
