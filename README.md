# Manu.dev: portfolio and blog

A single-page portfolio with a short blog, built with React and Bootstrap.

**Live:** https://manusharansah.github.io/Web_Chapter_2_Assignment_1/

![Home page](docs/home.png)

## Features

- About, skills, academics, projects and contact sections
- Blog list and article pages
- Responsive navigation
- Contact form that opens the visitor's email app (there is no server)

## Run it

```bash
npm ci
npm start        # development server
npm test         # tests
npm run build    # production build
npm run deploy   # publish build/ to the gh-pages branch (not run here)
```

## Structure

`src/PortfolioBlog.jsx` holds the page and blog content; `public/` holds static files.

## Status

Coursework. Built with Create React App, which is no longer maintained; the build passes with accessibility warnings about `href="#"` links.
