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

## Land inspection

Hover over land or tap it to inspect a crustal block. Dragging rotates the globe. Tap away or press Escape to dismiss the tooltip. During playback the selection follows the surface under the pointer. The caption gives the nearest reference age.

The red channel of the offscreen land mask encodes block IDs. Picking and shading share the inverse projection and coastline displacement. In dist/regions.js, each regionKeys row matches a timeline snapshot. Seven base shapes can be supplemented by smaller blocks. IDs describe visible schematic regions at one snapshot, not persistent geological plate identities across billions of years.

Additional references include [Archean supercratons](https://www.sciencedirect.com/science/article/pii/S0301926812002355), [Nuna configurations](https://www.sciencedirect.com/science/article/abs/pii/S0301926813001678), [Li et al., Figure 9](https://web.viu.ca/earle/geol305/labs/Lietal_IGCP440_map_2008.pdf) and [Pangaea](https://www.sciencedirect.com/topics/earth-and-planetary-sciences/pangaea).
