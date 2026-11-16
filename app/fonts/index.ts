import localFont from 'next/font/local'

// Vendored latin files. next/font/google downloads CSS at build time, and
// Google sometimes returns extensionless /l/font URLs that crash the build.
// Paths stay inline so the font loader can see them statically.
//
// Only the site-wide font lives here: app/layout.tsx imports this module on
// every route, and next/font preloads every font defined in an imported module.
// Landing-page fonts are in ./landing.ts so they are not preloaded site-wide.

export const siteInter = localFont({
  src: './inter-latin.woff2',
  weight: '100 900',
  style: 'normal',
  display: 'swap',
  variable: '--font-inter',
})
