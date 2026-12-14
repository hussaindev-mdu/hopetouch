// GitHub Pages has no server-side routing. Serving the app shell as 404.html makes
// deep links such as /about or /contact load the app, which then renders the route.
import { copyFileSync, existsSync } from 'node:fs'

if (!existsSync('dist/index.html')) {
  console.error('dist/index.html not found: run the build first.')
  process.exit(1)
}
copyFileSync('dist/index.html', 'dist/404.html')
console.log('Created dist/404.html (SPA fallback for GitHub Pages)')
