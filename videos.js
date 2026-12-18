// Videos live in numbered folders: videos/1/original.mp4 + videos/1/interpolated.mp4, videos/2/..., etc.
// GitHub Pages can't list folders, so we probe: known extensions per file, consecutive folder numbers.
const VIDEO_EXTS = ['mp4', 'webm', 'mkv', 'mov', 'm4v'];

// HEAD with retries: GitHub Pages occasionally answers 503 right after a deploy.
async function head(url) {
  for (let tries = 0; tries < 3; tries++) {
    try { const r = await fetch(url, { method: 'HEAD' }); if (r.status < 500) return r; } catch (e) { /* retry */ }
    await new Promise(res => setTimeout(res, 400 * (tries + 1)));
  }
  return null;
}

async function findVideo(kind, id) {
  for (const ext of VIDEO_EXTS) {
    const url = `videos/${id}/${kind}.${ext}`;
    const r = await head(url);
    if (r && r.ok) return { name: `${kind}.${ext}`, url, ext, size: +r.headers.get('content-length') || 0 };
  }
  return null;
}

// Returns [{id, o, i}] for folders 1, 2, 3... and stops at the first folder with neither file.
// o / i are null when that file is missing.
async function listComparisons(max = 50) {
  const out = [];
  for (let id = 1; id <= max; id++) {
    const [o, i] = await Promise.all([findVideo('original', id), findVideo('interpolated', id)]);
    if (!o && !i) break;
    out.push({ id, o, i });
  }
  return out;
}
