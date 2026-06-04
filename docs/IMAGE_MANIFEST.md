# Image Manifest

The live pages currently use networked demo images from Unsplash image URLs. These are temporary realistic placeholders and should be replaced with Divine Flowers-owned photography before launch.

## Visible Network Images

| Usage | File | Current Image URL Pattern | Replacement Recommendation |
|---|---|---|---|
| Homepage hero image | `css/style.css` | `images.unsplash.com/photo-1465146344425...` | Real premium landscape or flower field hero image |
| Homepage featured garden | `index.html` | `images.unsplash.com/photo-1501004318641...` | Real completed garden / planted border |
| Homepage featured floral | `index.html` | `images.unsplash.com/photo-1526047932273...` | Real orchid or event floral arrangement |
| Services landscape | `services.html` | `images.unsplash.com/photo-1501004318641...` | Real design/build or garden installation image |
| Services floral | `services.html` | `images.unsplash.com/photo-1526047932273...` | Real orchid/floral styling image |
| Services event | `services.html` | `images.unsplash.com/photo-1519225421980...` | Real wedding/event florals |
| Services care | `services.html` | `images.unsplash.com/photo-1416879595882...` | Real garden care / team at work image |
| Browse project cards | `browse.html` | Multiple `images.unsplash.com/...` URLs | Real project photography |
| About story | `about.html` | `images.unsplash.com/photo-1504198453319...` | Founder/team/artisan studio photo |
| Journal cards | `journal.html` | Multiple `images.unsplash.com/...` URLs | Real editorial photography |
| Contact card | `contact.html` | `images.unsplash.com/photo-1490750967868...` | Studio/contact or signature orchid image |

## Source Research

Useful royalty-free source pages consulted:

- Unsplash wedding flower arrangements: `https://unsplash.com/s/photos/wedding-flower-arrangement`
- Unsplash garden path photo page: `https://unsplash.com/photos/lush-garden-path-with-blooming-flowers-and-trees-Yr468KaBqJI`
- Unsplash landscape gardener search: `https://unsplash.com/s/photos/landscape-gardener`
- Pexels garden pathway photo page: `https://www.pexels.com/photo/lush-flower-covered-garden-pathway-30740957/`

## Final Asset Recommendations

For launch, prepare:

- WebP or AVIF files for all large images.
- JPG fallback if needed.
- `srcset` for key images.
- Descriptive alt text for every image.
- A logo/favicon export package from the original vector logo.

Suggested dimensions:

- Hero: 2400px wide landscape or tall editorial crop.
- Portfolio cards: 1200px wide.
- Journal cards: 1000px wide.
- Contact/story images: 1200px wide.

Keep originals outside the website root and publish only optimized exports.
