import type { NextConfig } from "next";

// Evaluated by next build and serialized into the standalone artifact.
// An unknown/local revision must never be presented as a production SHA.
const buildCommitSha = process.env.BUILD_COMMIT_SHA;
const commitSha = buildCommitSha?.length === 40 && /^[a-f0-9]{40}$/.test(buildCommitSha)
  ? buildCommitSha
  : null;

// Politique en mode « rapport seul » : le navigateur signale les écarts sans rien bloquer. Sources listées d'après le code :
// Umami (analytics.allianceconsultants.net), Google Analytics à l'acceptation (googletagmanager, google-analytics),
// Calendly ou Cal.com dans un cadre de réservation, scripts Next.js en ligne (hydratation et données structurées).
const contentSecurityPolicyReportOnly = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://analytics.allianceconsultants.net https://www.googletagmanager.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  "connect-src 'self' https://analytics.allianceconsultants.net https://www.googletagmanager.com https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com",
  "frame-src https://calendly.com https://cal.com",
  "frame-ancestors 'self'",
  "base-uri 'self'",
  "object-src 'none'",
].join("; ");

const nextConfig: NextConfig = {
  output: "standalone",
  poweredByHeader: false,
  async headers() {
    return [{
      source: "/:path*",
      headers: [
        { key: "Content-Security-Policy-Report-Only", value: contentSecurityPolicyReportOnly },
        ...(commitSha ? [{ key: "x-commit-sha", value: commitSha }] : []),
      ],
    }];
  },
};

export default nextConfig;
