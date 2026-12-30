# bryceroberts13.github.io

Personal website. Built with [Astro](https://astro.build/), deployed to GitHub Pages.

github: https://github.com/BryceRoberts13/bryceroberts13.github.io
deployment: https://bryceroberts13.github.io/

## Development

```bash
npm install
npm run dev      # Local dev server
npm run build    # Production build
npm run preview  # Preview production build
```

## Adding things

- **A note:** add a markdown file to `src/content/garden/`. Tag it `patch-notes` to mark it as one.
- **A project:** add a markdown file to `src/content/projects/`. `command` is its name in the prompt, `shape` is its ASCII object, and `photos` lists names from `src/data/photos.ts`. A `>` quote becomes a margin note.
- **Archiving a project:** add `replacedBy: <new file name>` to the old one. It gets a notice, leaves the main list, and moves to the archive on the projects page. Give it a different `command`.
- **A puzzle attempt:** copy `src/content/puzzles/example.md` and set `draft: false`. New months go in `src/data/puzzles.ts`.
- **A photo:** put it in `src/assets/shop/` and add it to `src/data/photos.ts`.
- **Originals:** full-size shop photos and clips live in `originals/`. They stay in git but are not published.
- **An ASCII object:** add a distance function to `O` in `src/scripts/ascii.ts`, then list it in `src/scripts/objects.ts` to have it carved on the home page.

The site before the 2026 redesign is tagged `site-v1`.

## Deployment

Pushes to `main` automatically deploy via GitHub Actions.

---

## Project Dashboard & TODOs

This section serves as a centralized hub for tracking website development, future features, and ongoing thoughts.

### Current Objectives
- [ ] Add a Gaming Section: A new page/section to highlight gaming interests.
- [ ] Write better articles for all your projects (the ones there)
- [ ] Write Article for 14.18 project
- [ ] **Build a Patchnotes Page**: A dedicated page for short, changelog-style life and site updates.
- [ ] need to edit the about me section
- [ ] make the resume tab better, ie have all the parts there + a link to download a real resume

### Future Features (Backlog)
- **RSS Feed**: Implement `@astrojs/rss` for the digital garden.

## Inspiraion:
1. https://www.taniarascia.com/blog/
2. https://paulstamatiou.com/
3. https://brittanychiang.com/#projects
4. https://agniv.me/
5. https://people.csail.mit.edu/karger/
6. https://www.instagram.com/reels/Db15Zn0hSmH/
