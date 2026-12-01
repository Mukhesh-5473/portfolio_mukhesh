# Portfolio

Plain HTML, CSS and JavaScript. No build step. Works on GitHub Pages as is.

## Files

- `index.html`        page shell (rarely edited)
- `css/style.css`     all styling
- `js/app.js`         rendering, navigation, image viewer, starfield
- `data/content.js`   ALL your content (the only file you edit regularly)
- `assets/blender/`   renders, thumbnails, videos
- `assets/certificates/`  certificate images

## Add a new Blender render

1. Export a JPG (about 1600px wide, under 500 KB) into `assets/blender/`.
2. Open `data/content.js`, copy a block inside `blender: [ ... ]`, paste it at the top, change title, image path, description and tags.
3. For an animation, also add `video: "assets/blender/name.mp4"` and use a still frame as `image`.

## Add a new coding project

Copy a block inside `code: [ ... ]`, paste it at the top, edit the text. `github` and `live` are optional.

## Add a certificate

Put the image in `assets/certificates/`, then add a block inside `certificates: [ ... ]` (an example is in the file).

## Publish

Commit and push. GitHub Pages updates in about a minute.

Tip: GitHub rejects files over 100 MB, and big videos slow the site. Compress with
`ffmpeg -i in.mp4 -vcodec libx264 -crf 26 -vf scale=-2:720 out.mp4`
or host long videos on YouTube and link them.
