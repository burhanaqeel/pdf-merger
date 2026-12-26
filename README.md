# PDF Merger

Merge PDFs from several folders by matching file names. If `invoice-042.pdf` exists in both `january/` and `january-signed/`, you get one `invoice-042.pdf` that contains the pages of both. Everything runs in your browser and no file is uploaded anywhere.

**[Try the live demo](https://burhanaqeel.github.io/pdf-merger/)**

![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat&logo=nextdotjs&logoColor=white) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white) ![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-06B6D4?style=flat&logo=tailwindcss&logoColor=white) [![License: MIT](https://img.shields.io/badge/license-MIT-blue?style=flat)](LICENSE) [![Build](https://github.com/burhanaqeel/pdf-merger/actions/workflows/build.yml/badge.svg)](https://github.com/burhanaqeel/pdf-merger/actions/workflows/build.yml)

![Review screen showing invoice-041, 042 and 043 each matched across the january and january-signed folders](docs/images/matches.png)

## How it works

1. **Add folders.** Pick two or more folders. The PDFs at the top level of each folder are read. Subfolders are ignored.
2. **Review matches.** Files are grouped by name, ignoring case and surrounding spaces. A file that has no match in another folder is listed separately and left out.
3. **Arrange pages.** Page thumbnails are rendered with PDF.js. You can reorder or remove pages in any merged file.
4. **Download.** The merged files are built with pdf-lib. In browsers that support the File System Access API, they are saved straight into a folder you choose. Otherwise you get a ZIP file.

Folder picking works best in Chromium browsers such as Chrome and Edge.

<details>
<summary>See the page arrangement step</summary>

![Page editor with a tab for each merged file and page thumbnails that can be moved or removed](docs/images/pages.png)

</details>

## Quick start

You need Node.js 20 or later.

```sh
git clone https://github.com/burhanaqeel/pdf-merger.git
cd pdf-merger
npm install
npm run dev
```

Open [http://localhost:3001](http://localhost:3001).

## Docker

Copy the example environment file, then start the development or production container:

```sh
cp .env.example .env
npm run docker:dev     # hot reload on port 3001
npm run docker:prod    # production build, reads .env.production
```

`scripts/deploy.sh` builds and starts the production container on a server.

## Static hosting

The app needs no server, so it can also be exported as plain files:

```sh
STATIC_EXPORT=true npm run build
```

The site is written to `out/`. If it will be served from a subfolder, set `BASE_PATH` too, for example `BASE_PATH=/pdf-merger`.

## Project structure

```text
src/app/                 Next.js App Router entry
src/components/          Step panels: folders, matches, page arrangement, download
src/hooks/usePdfMerger.ts  State for the whole flow
src/lib/matching.ts      Groups files by name
src/lib/pdf/             Page merging (pdf-lib) and thumbnails (PDF.js)
src/lib/download.ts      ZIP and folder output
```

## Built with

Next.js 16, React 19, TypeScript, Tailwind CSS 4, pdf-lib, PDF.js and JSZip.

## License

MIT. See [LICENSE](LICENSE).
