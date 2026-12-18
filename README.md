# Original vs Interpolated

Plays an original 24fps clip and its frame-interpolated version side by side, in sync.
Audio comes from the original. Hosted on GitHub Pages.

## Add your videos

Commit them into `videos/` with exactly these names (extension can be mp4, webm, mkv, mov or m4v):

```
videos/original.mp4
videos/interpolated.mp4
```

Limits: GitHub rejects files over 100 MB (use `git push`, not the web uploader, past 25 MB),
and Pages sites should stay under 1 GB. Git LFS files are not served by Pages.

## Publish

Repo → Settings → Pages → Deploy from a branch → `main` / `(root)`. The site appears at
`https://<user>.github.io/<repo>/`.

## Controls

Space play/pause, ← / → seek 5s, `,` / `.` step one frame. Loop checkbox, volume slider.

## How sync works

Both clips always play at 1x with no speed changes and no drift correction. Every start
(play, resume, seek, loop restart) pauses both, seeks both to the same time, waits until both
can play, then calls `play()` on both in the same tick. The original is the master: the loop
ends when the original ends, and the interpolated clip is cut there if it is slightly longer.

## Video test & codec info

`test.html` (linked from the main page) opens either clip on its own and reads the file to report
container, video codec/profile/level, bit depth, chroma, fps, bitrate and audio codec, whether your
browser can decode each, and live dropped-frame stats. If something's wrong it says which stream
is the problem and gives the matching ffmpeg command (re-encode video, convert audio only, or just remux).

H.264 / yuv420p / 8-bit with AAC audio in an `.mp4` is the safest choice everywhere.

## Local preview

Needs a server with Range support so seeking works (`python -m http.server` does not have it;
`npx serve` does). Pushing to Pages is usually easier.
