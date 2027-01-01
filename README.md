# Ziyu Li · Personal website

A static version of [vvvpollo.xyz](https://www.vvvpollo.xyz/). The four pages in `docs/` work without Hostinger, Google Drive, a package manager, or a build step.

## Preview

Open [docs/index.html](docs/index.html) in a browser, or run this command from the repository folder.

```sh
python3 -m http.server 8765 --bind 127.0.0.1 --directory docs
```

Open [the local preview](http://127.0.0.1:8765/). Stop the server with Control-C. Links to papers and games require internet access.

## Editing the site

| Content | Files |
| --- | --- |
| About, selected publications, honors | `docs/index.html` and `docs/assets/publications/*.bib` |
| Game banners and destinations | `docs/game-design/index.html` and `docs/assets/games/` |
| Artist statement, gallery order and descriptions | `docs/photography/index.html` |
| Gallery crops and full-resolution lightbox images | `docs/assets/photos/preview-*.jpg` and `portrait-*.jpg` |
| Documents | `docs/cv/index.html` and `docs/assets/documents/` |
| Typography, colors, layout and behavior | `docs/assets/site.css` and `docs/assets/site.js` |

The navigation and contact information are in each HTML file. The homepage portrait uses the existing crop, capped at 272 pixels wide on desktop. Space Grotesk and Rubik are served locally with their OFL licenses in `docs/assets/fonts/`.

### Replacing a PDF

The CV and resume are local snapshots. Changes in Drive won't sync. Replace `ziyu-li-cv.pdf` or `ziyu-li-resume.pdf` in `docs/assets/documents/`, keeping the filename. To update the page previews, run these commands from the repository root. The optional Python dependencies are only for refreshing documents.

```sh
python3 -m venv .venv
.venv/bin/python -m pip install pypdfium2 Pillow
.venv/bin/python tools/refresh_documents.py
```

Review the CV page and remove any unused preview images reported by the script before publishing.

## GitHub Desktop and Pages

1. In GitHub Desktop, choose **File → Add Local Repository** and select the folder containing this README. [GitHub Desktop guide](https://docs.github.com/en/desktop/adding-and-cloning-repositories/adding-an-existing-project-to-github-using-github-desktop?platform=mac)
2. To store a private copy on GitHub, choose **Publish repository**, select your personal account and keep **Keep this code private** checked. Publishing the repository does not enable Pages.
3. When ready to host, review the contact information in the footer and PDFs, plus the full-resolution photos. A personal Pages site is public even when its source is private. GitHub Free requires a public repository for Pages. For a private personal source repository, GitHub Pages requires GitHub Pro. [GitHub Pages plans](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages)
4. When you choose to deploy, use **Settings → Pages → Deploy from a branch → main → /docs**. Relative links support both a project subdirectory and a custom domain. [Publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

The repository has no custom domain file or deployment workflow. Test the Pages URL before changing DNS or cancelling hosting. Keep the domain registration active if you plan to use the same address.

## Content notes

- The earlier `strong-tact.github.io` link returned 404. The banner opens the [Dice Adventure Competition](https://hmt-games.github.io/).
- The [FDG 2025 awards list](https://fdg2025.org/BestPaperAwards.html) identifies the Games Pedagogy & Games Beyond Entertainment category. That site returned a certificate error during testing. The homepage uses the [Teachable AI Lab award record](https://tail.cc.gatech.edu/publications/zhang-fdg-2025/). The paper appears under its final published title, which differs from the earlier title in the original CV.
- The other papers are [Vertical Farm](https://tail.cc.gatech.edu/publications/li-hai-2025/) and [Toward a Framework for Characterizing Teaming Difficulties in Cooperative Video Games](https://ojs.aaai.org/index.php/AAAI-SS/article/view/35565). The 2024 honors come from the existing CV and resume.
