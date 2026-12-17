import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import { ROUTE_META } from './src/routeMeta.ts';

function escapeAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function chafStaticRoutesPlugin(): Plugin {
  let outDir = 'dist';
  let rootDir = process.cwd();

  return {
    name: 'chaf-static-routes',
    configResolved(config) {
      outDir = config.build.outDir;
      rootDir = config.root;
    },
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        const rawUrl = req.url ?? '/';
        const [pathname = '/'] = rawUrl.split('?');
        const isAsset =
          pathname.startsWith('/@') ||
          pathname.startsWith('/src/') ||
          pathname.startsWith('/node_modules/') ||
          /\.[a-z0-9]+$/i.test(pathname);
        if (!isAsset) {
          req.url = '/index.html';
        }
        next();
      });
    },
    closeBundle() {
      const distRoot = path.resolve(rootDir, outDir);
      const indexFile = path.join(distRoot, 'index.html');
      if (!fs.existsSync(indexFile)) return;

      const templateHtml = fs.readFileSync(indexFile, 'utf-8');
      const siteOrigin = (process.env.PUBLIC_SITE_URL || 'https://bd-chaf.com').replace(/\/$/, '');

      for (const route of ROUTE_META) {
        const canonical = `${siteOrigin}${route.path}`;
        const robotsTag = route.noindex
          ? '\n    <meta name="robots" content="noindex,follow" />'
          : '';
        const headTags = [
          `<title>${escapeAttr(route.title)}</title>`,
          `<meta name="description" content="${escapeAttr(route.description)}" />`,
          `<link rel="canonical" href="${escapeAttr(canonical)}" />`,
          `<meta property="og:type" content="website" />`,
          `<meta property="og:title" content="${escapeAttr(route.title)}" />`,
          `<meta property="og:description" content="${escapeAttr(route.description)}" />`,
          `<meta property="og:url" content="${escapeAttr(canonical)}" />${robotsTag}`,
        ].join('\n    ');

        const routeHtml = templateHtml
          .replace(/<title>[\s\S]*?<\/title>/i, '')
          .replace(/<meta\s+name="description"[\s\S]*?>/i, '')
          .replace('</head>', `    ${headTags}\n  </head>`);

        const targetPath =
          route.path === '/'
            ? indexFile
            : path.join(distRoot, route.path.replace(/^\/|\/$/g, ''), 'index.html');

        fs.mkdirSync(path.dirname(targetPath), { recursive: true });
        fs.writeFileSync(targetPath, routeHtml, 'utf-8');
      }

      const notFoundHtml = templateHtml.replace(
        '</head>',
        '    <meta name="robots" content="noindex,follow" />\n  </head>',
      );
      fs.writeFileSync(path.join(distRoot, '404.html'), notFoundHtml, 'utf-8');
    },
  };
}

export default defineConfig({
  // Align with the Stage 1 template's PUBLIC_* environment variable convention
  envPrefix: 'PUBLIC_',
  plugins: [chafStaticRoutesPlugin()],
  server: {
    // Matches the WordPress MU-plugin CORS allowlist (http://localhost:4321)
    port: 4321,
  },
  build: {
    // Matches the Vercel Output Directory setting
    outDir: 'dist',
  },
  resolve: {
    // Prevents duplicate React instances and `_jsxDEV is not a function` Vite cache errors
    dedupe: ['react', 'react-dom'],
  },
});
