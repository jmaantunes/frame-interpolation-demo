// Finds videos/<kind>.<ext>. GitHub Pages can't list folders, so we probe known extensions.
const VIDEO_EXTS = ['mp4', 'webm', 'mkv', 'mov', 'm4v'];
async function findVideo(kind) {
  for (const ext of VIDEO_EXTS) {
    const url = `videos/${kind}.${ext}`;
    try {
      const r = await fetch(url, { method: 'HEAD' });
      if (r.ok) return { name: `${kind}.${ext}`, url, ext, size: +r.headers.get('content-length') || 0 };
    } catch (e) { /* try next */ }
  }
  return null;
}
