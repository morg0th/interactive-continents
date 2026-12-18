# Terra · Continental Drift

A Russian-language interactive 3D atlas from the proposed Vaalbara supercraton to Earth today. Built with browser APIs, without a build step, analytics or runtime dependencies.

## Run

Open dist/index.html directly or run `python3 -m http.server 8000 --directory dist` and visit http://localhost:8000. Deploy the contents of dist to any static host.

## Explore

Drag the globe to orbit, scroll or use the zoom controls, and reset the camera with the target button. Press Space to play or pause. Scrub between events or select a marker. Each interval gets equal screen time so recent events remain accessible.

## Model and limits

A software orthographic renderer maps a procedural relief texture onto a sphere. Land blocks follow hand-authored keyframes. Outlines, colors, topography and intermediate trajectories are illustrative, including modern coastlines. This is an educational visualization, not a plate rotation dataset. Early configurations are particularly uncertain. Ages are rounded snapshots, not exact boundaries.

## Reading

- [De Kock et al. — Vaalbara](https://people.earth.yale.edu/sites/default/files/files/Evans/35_09g-deKock%2BVaalbara.pdf)
- [Evans & Mitchell — Nuna](https://people.earth.yale.edu/sites/default/files/files/Evans/46_11b-Nuna.pdf)
- [Rodinia supercycle](https://doi.org/10.1016/B978-0-12-818533-9.00006-0)
- [USGS — This Dynamic Earth](https://pubs.usgs.gov/gip/dynamic/dynamic.html)

## Verification

Run `node --check dist/atlas.js`. Check both timeline endpoints, play/pause, reverse scrubbing, pole views, zoom limits and source links on narrow and wide screens. Keep technical contributions in English and visitor-facing text in Russian.
