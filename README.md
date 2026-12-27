# Jahnavi Yandrapu — React Portfolio

A responsive portfolio built with React and Vite.

## Run locally

1. Install Node.js (LTS).
2. Extract this folder and open it in VS Code.
3. Open a terminal in this folder and run:

```bash
npm install
npm run dev
```

4. Open the local URL printed by Vite (usually `http://localhost:5173`).

## Build for deployment

```bash
npm run build
npm run preview
```

Vite outputs the production website into `dist/`.

## Personal links and project repositories

- Edit `src/data.js` to update your GitHub and LinkedIn URLs.
- Each project card already has a GitHub link.
- FindIt links directly to `https://github.com/YandrapuJahnavi/FindIt-Intelligent-Lost-and-Found`.
- The Loan Management System currently uses the previously supplied shortened link. Confirm that it opens the correct repository, or replace it with the direct repository URL.
- The Deep Learning project links to your GitHub repositories page because a direct project repository URL was not included in the resume. Replace it with the direct URL if the project has a public repository.

## Deploy to Vercel

1. Push this project to a GitHub repository.
2. In Vercel, select **Add New → Project** and import the repository.
3. Vercel detects Vite. Use build command `npm run build` and output directory `dist`.
4. Deploy. Future pushes to the connected branch will trigger redeployments.

## Project structure

```text
jahnavi-react-portfolio/
├── public/
│   └── assets/
│       ├── profile.webp
│       └── Jahnavi_Yandrapu_Resume.pdf
├── src/
│   ├── App.jsx
│   ├── data.js
│   ├── main.jsx
│   └── styles.css
├── index.html
├── package.json
└── README.md
```
