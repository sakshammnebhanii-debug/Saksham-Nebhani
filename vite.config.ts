import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { defineConfig, type Plugin } from 'vite';

function portraitSyncPlugin(): Plugin {
  return {
    name: 'portrait-sync-plugin',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = req.url?.split('?')[0];

        if (url === '/api/portrait' && req.method === 'GET') {
          const jsonPath = path.resolve(__dirname, 'public/saved_portrait.json');
          if (fs.existsSync(jsonPath)) {
            const content = fs.readFileSync(jsonPath, 'utf-8');
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(content);
            return;
          }
          res.writeHead(404, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: 'No custom portrait saved' }));
          return;
        }

        if (url === '/api/sync-poster' && req.method === 'POST') {
          let body = '';
          req.on('data', (chunk) => {
            body += chunk;
          });
          req.on('end', () => {
            try {
              const data = JSON.parse(body);
              const { stageId, poster } = data || {};
              if (stageId && poster && typeof poster === 'string') {
                const base64Match = poster.match(/^data:image\/\w+;base64,(.+)$/);
                if (base64Match) {
                  const buffer = Buffer.from(base64Match[1], 'base64');
                  const filename = `saved_poster_${stageId}.jpg`;
                  fs.writeFileSync(path.resolve(__dirname, `public/${filename}`), buffer);
                  if (fs.existsSync(path.resolve(__dirname, 'dist'))) {
                    fs.writeFileSync(path.resolve(__dirname, `dist/${filename}`), buffer);
                  }

                  if (stageId === 'stage-4') {
                    fs.writeFileSync(path.resolve(__dirname, 'public/waqt_poster.jpg'), buffer);
                    fs.writeFileSync(path.resolve(__dirname, 'public/waqt_poster.png'), buffer);
                    if (fs.existsSync(path.resolve(__dirname, 'dist'))) {
                      fs.writeFileSync(path.resolve(__dirname, 'dist/waqt_poster.jpg'), buffer);
                      fs.writeFileSync(path.resolve(__dirname, 'dist/waqt_poster.png'), buffer);
                    }
                  } else if (stageId === 'stage-1') {
                    fs.writeFileSync(path.resolve(__dirname, 'public/dakait_poster.jpg'), buffer);
                  } else if (stageId === 'stage-2') {
                    fs.writeFileSync(path.resolve(__dirname, 'public/stage2_poster.jpg'), buffer);
                  } else if (stageId === 'stage-3') {
                    fs.writeFileSync(path.resolve(__dirname, 'public/stage3_poster.jpg'), buffer);
                  }
                }

                // Update public/saved_posters.json
                const jsonPath = path.resolve(__dirname, 'public/saved_posters.json');
                let map: Record<string, string> = {};
                if (fs.existsSync(jsonPath)) {
                  try {
                    map = JSON.parse(fs.readFileSync(jsonPath, 'utf-8'));
                  } catch {}
                }
                map[stageId] = `/saved_poster_${stageId}.jpg?t=${Date.now()}`;
                fs.writeFileSync(jsonPath, JSON.stringify(map, null, 2));
                if (fs.existsSync(path.resolve(__dirname, 'dist'))) {
                  fs.writeFileSync(path.resolve(__dirname, 'dist/saved_posters.json'), JSON.stringify(map, null, 2));
                }

                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ success: true, url: map[stageId] }));
                return;
              }
            } catch (err) {
              console.error('Error syncing poster:', err);
            }
            res.writeHead(400, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Invalid payload' }));
          });
          return;
        }

        if (url === '/api/posters' && req.method === 'GET') {
          const jsonPath = path.resolve(__dirname, 'public/saved_posters.json');
          if (fs.existsSync(jsonPath)) {
            const content = fs.readFileSync(jsonPath, 'utf-8');
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(content);
            return;
          }
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({}));
          return;
        }

        next();
      });
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), portraitSyncPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
