# Asad Ullah — Portfolio

Plain HTML + CSS + vanilla JS. No build step, no frameworks, no backend. Works on GitHub Pages as-is.

```
index.html          page shell (head/SEO + empty <main>)
css/style.css       design system and components
css/responsive.css  tablet / mobile layouts
js/data.js          ALL content: personal info, services, skills, reviews, portfolio projects
js/sizes.js         image dimensions (auto-generated, prevents layout shift)
js/main.js          renders the sections (SECTIONS list) + nav, reveal, mobile menu
js/portfolio.js     portfolio grid, category filter, lightbox
assets/portfolio/   full-size WebP images   (assets/portfolio/thumbs/ = grid thumbnails)
assets/profile/ assets/clients/ favicon/ tools/
```

## Deploy (GitHub Pages)
1. In your `asad6410.github.io` repo, delete the old files and copy everything from this folder to the repo root.
2. Commit and push to `main`. The site is live at https://asad6410.github.io/ within a minute.

## Add a new project
1. Put your image(s) in a folder (JPG/PNG), then run `python tools/optimize.py path/to/folder`
   (needs `pip install pillow`). This creates `assets/portfolio/<name>.webp` + `thumbs/<name>.webp` and updates `js/sizes.js`.
   *No Python? Make a WebP (max ~1800px long side) and a ~800px-wide copy in `thumbs/` with the same file name; the site still works, just without pre-set sizes.*
2. Open `js/data.js` and add a line inside `portfolioProjects` (position = order on the site):
```js
{ title: "Social Media Advertisement", type: "Instagram Post", category: "Advertisement", image: "my-new-ad.webp" },
```
Multi-image project (shows a “+N” badge, lightbox steps through every image):
```js
{ title: "Brand Identity Design", type: "Logo Design", category: "Branding", image: "cover.webp", gallery: ["slide-2.webp", "slide-3.webp"] },
```

## Add a new category
Just use a new `category` name in any project (e.g. `category: "Packaging"`). A filter button appears automatically.
To control where it sits in the filter bar, add it to `categories` in `js/data.js`.

## Edit / reorder / remove
- Remove a project: delete its line. Reorder: move the line.
- Text (name, title, about, services, skills, education, work, reviews, contact, social links) is all in `SITE` in `js/data.js`.
- Add a whole new section: add an entry to the `SECTIONS` list in `js/main.js` (give it `nav: "Label"` to add a menu link).
- Colors and fonts: variables at the top of `css/style.css` (`--acc` is the accent color).
