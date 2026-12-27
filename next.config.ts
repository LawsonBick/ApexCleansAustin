import type { NextConfig } from "next";
import legacyRedirects from './lib/legacy-redirects.json';
const nextConfig: NextConfig = {
 poweredByHeader: false,
 async headers() { return [{ source: "/:path*", headers: [{"key": "X-Content-Type-Options", "value": "nosniff"}, {"key": "X-Frame-Options", "value": "SAMEORIGIN"}, {"key": "Referrer-Policy", "value": "strict-origin-when-cross-origin"}, {"key": "Permissions-Policy", "value": "camera=(), microphone=(), display-capture=()"}, {"key": "Content-Security-Policy", "value": "object-src 'none'; base-uri 'self'; frame-ancestors 'self'; form-action 'self'"}] }]; },
 async redirects() {
  return Object.entries(legacyRedirects).map(([source,destination]) => ({source:encodeURI(source),destination,permanent:true}));
 },
};
export default nextConfig;
