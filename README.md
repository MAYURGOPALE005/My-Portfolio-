# Mayur Gopale — Personal Portfolio

A responsive personal portfolio showcasing Mayur Gopale's background, skills, projects, education, and contact information. It is built with plain HTML, CSS, and JavaScript, with no build step or runtime dependencies.

The visual theme uses a deep charcoal-black background, white typography, and emerald accents. A theme toggle, mobile navigation, and motion preferences are supported.

## Features

- Responsive layout for desktop, tablet, and mobile
- Dark-first design with an optional light theme
- Mobile navigation, active-section highlighting, and back-to-top control
- Animated page loader, typing headline, and scroll reveals
- About, skills, projects, education, experience, strengths, and contact sections
- Resume preview and download
- Client-side contact form validation that opens a pre-filled Gmail compose window
- Accessible labels, keyboard focus styles, and reduced-motion support

> The contact form is static: it does not send data to a server. Visitors submit the pre-filled message from their own email client.

## Technologies

- HTML5
- CSS3 (custom properties, responsive layouts, and media queries)
- Vanilla JavaScript (no frameworks or dependencies)
- Google Fonts: Inter and Sora, with local system-font fallbacks

## Project structure

```text
portfolio/
├── index.html
├── README.md
├── .gitignore
├── .gitattributes
├── assets/
│   ├── resume.pdf
│   ├── icons/
│   │   └── favicon.svg
│   └── images/
│       └── profile.jpg
├── css/
│   └── style.css
└── js/
    └── script.js
```

## Requirements

No package installation or compilation is required. To preview locally, use a modern web browser. Python 3 is optional if you want to run a local web server.

## Run locally

1. Download or clone this repository.
2. Open `index.html` in a browser.

To serve the site locally with Python instead:

```bash
python -m http.server 8000
```

Then visit <http://localhost:8000>.

## Publish with GitHub Pages

1. Create a new, empty repository on GitHub (for example, `mayur-portfolio`). Do not initialize it with another README if you plan to push this project from your computer.
2. From a terminal opened in this project folder, initialize Git and make the first commit:

   ```bash
   git init
   git add .
   git commit -m "Prepare portfolio for GitHub Pages"
   git branch -M main
   ```

3. Copy the HTTPS repository URL from GitHub and add it as the remote. Replace the example URL with your own:

   ```bash
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
   git push -u origin main
   ```

4. On GitHub, open the repository and go to **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**. Select the `main` branch and the `/(root)` folder, then select **Save**.
6. Wait for the Pages deployment to finish. You can follow it under the repository's **Actions** tab or **Settings → Pages**.
7. Open the published URL shown on the Pages settings screen. For a regular repository, the URL is usually:

   ```text
   https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/
   ```

   For a user-site repository named `YOUR-USERNAME.github.io`, the URL is:

   ```text
   https://YOUR-USERNAME.github.io/
   ```

GitHub Pages serves `index.html` from the repository root. The site's CSS, JavaScript, favicon, profile image, and resume use relative paths, so they work from both the root URL and a repository subpath.

## Updating the site

After editing files, save and publish the updates with:

```bash
git add .
git commit -m "Update portfolio"
git push
```

GitHub Pages redeploys the site after each push to the configured branch.
