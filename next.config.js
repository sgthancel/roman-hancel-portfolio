/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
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
