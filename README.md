# Rutvik Raut portfolio

A static, responsive portfolio built with HTML, CSS and JavaScript. The checked-in `index.html` is ready to serve on GitHub Pages without a build step.

## Preview

From this directory, run `npx serve .` or use any static HTTP server. Opening `index.html` directly also works.

## Update content

Edit the project and skill records in `build.mjs`, then run `node build.mjs` to regenerate `index.html`. The same file contains the page structure and contact information. Edit `style.css` for presentation and `script.js` for interactions.

The resume is the supplied PDF at `assets/Rutvik_Raut_Resume.pdf`. Replace that file to update the download. The Expense Tracker preview is an actual repository screenshot. The other project visuals are labeled implementation diagrams.

Project descriptions are based on the public repositories and their source. The repositories documented local setups; no public deployment was verified. Update the demo actions in `build.mjs` when a public URL is available.

## GitHub Pages

Copy the contents of this directory into the repository's publishing branch. In Settings → Pages, choose Deploy from a branch and select the root directory. All asset links are relative and work under the `/Portfolio/` project path. Regenerate the HTML before publishing any changes to `build.mjs`.
