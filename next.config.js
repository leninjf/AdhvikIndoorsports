/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  env: {
    SENDGRID_API_KEY: process.env.SENDGRID_API_KEY,
    CONTACT_EMAIL: process.env.CONTACT_EMAIL
  }
}
module.exports = nextConfig
