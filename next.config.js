/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  async headers() {
    const privateHeaders = [{ key: "X-Robots-Tag", value: "noindex, nofollow" }]
    return [
      { source: "/strategy/:path*", headers: privateHeaders },
      { source: "/login/:path*", headers: privateHeaders },
    ]
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "romanhancel.com" }],
        destination: "https://www.romanhancel.com/:path*",
        permanent: true,
      },
    ]
  },
}

module.exports = nextConfig
