# PDF Merger

Merge PDFs from several folders by matching file names. If `invoice-042.pdf` exists in both `january/` and `january-signed/`, you get one `invoice-042.pdf` that contains the pages of both. Everything runs in your browser and no file is uploaded anywhere.

[Quick start](#quick-start) · [How it works](#how-it-works) · [Docker](#docker) · [MIT license](LICENSE)

## How it works

1. **Add folders.** Pick two or more folders. The PDFs at the top level of each folder are read. Subfolders are ignored.
2. **Review matches.** Files are grouped by name, ignoring case and surrounding spaces. A file that has no match in another folder is listed separately and left out.
3. **Arrange pages.** Page thumbnails are rendered with PDF.js. You can reorder or remove pages in any merged file.
4. **Download.** The merged files are built with pdf-lib. In browsers that support the File System Access API, they are saved straight into a folder you choose. Otherwise you get a ZIP file.

Folder picking works best in Chromium browsers such as Chrome and Edge.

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
