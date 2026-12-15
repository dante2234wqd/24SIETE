/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // rutas de la web vieja: 301 a la sección equivalente de la landing
  async redirects() {
    return [
      ['/landing', '/'],
      ['/donde-estamos', '/'],
      ['/faqs', '/#ayuda'],
      ['/activate', '/#distribui'],
      ['/hablanos', '/#distribui'],
    ].map(([source, destination]) => ({ source, destination, statusCode: 301 }))
  },
}

export default nextConfig
