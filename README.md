# Punam Agrawal · Full-stack developer

I build web apps and APIs for startups and small businesses. My one-page portfolio pairs each case study with a feature you can try in the browser.

[Mobile preview](docs/mobile.png) · [Run locally](#run-locally) · [LinkedIn](https://www.linkedin.com/in/punam-agrawal-257263258/) · [Email me](mailto:agrawalpoonam099@gmail.com)

![Desktop portfolio showing a developer sitting on an illustrated software stack above the three project tabs](docs/homepage.png)

## Selected work

| Project | What I built | What you can try here |
| --- | --- | --- |
| [QuickURL](https://github.com/Punam2005/mern-url-shortner) | A link shortener with a dashboard for comparing clicks by country and device. | Turn a URL into a QR code, save it as a PNG, or [see the analytics dashboard](assets/quickurl-dashboard.png). |
| [Interview AI](https://github.com/Punam2005/AI-resume-builder) | An app that compares a résumé with a job description and identifies skills to practise. | Choose APIs, databases or testing, then reveal a hint for a sample interview question. |
| **ManageIT** · Team project | I designed the database tables and connected the Angular interface to Spring Boot APIs for tracking equipment and support tickets. | Assign a sample support ticket, resolve it and follow the activity log. |

The QR generator keeps your URL in the browser. The interview questions and support ticket use local examples, so you can explore them without an account or API key.

## Run locally

Open `index.html` in a modern browser, or serve the site locally with Git and Python 3. No package installation or build step is needed.

```sh
git clone https://github.com/Punam2005/portfolio.git
cd portfolio
python3 -m http.server 8088 --bind 127.0.0.1
```

Visit [http://127.0.0.1:8088](http://127.0.0.1:8088). Append `#quickurl`, `#interview` or `#manageit` to open a case study directly.

## How it works

- [**HTML**](index.html) holds the case studies, services, contact links and inline SVG illustration. The project descriptions stay readable with JavaScript disabled.
- [**CSS**](styles.css) handles the responsive layout, local fonts and reduced-motion preferences.
- [**JavaScript**](app.js) connects the project tabs to the illustration and URL. With a tab focused, use the left and right arrow keys to switch projects.
- **Request a quote** reads the selected service’s `data-service` value and prepares an email or WhatsApp draft. The visitor reviews and sends it.

## Deploy on Render

Create or update a **Static Site** connected to this repository.

| Setting | Value |
| --- | --- |
| Branch | `main` |
| Root Directory | Leave blank |
| Build Command | `npm install && npm run build` |
| Publish Directory | `dist` |

The [build script](scripts/build.mjs) uses Node.js built-ins to copy `index.html`, `styles.css`, `app.js` and `assets/` into a clean `dist/` folder. Render publishes that folder. There are no npm dependencies.

To check the same output locally, run `npm run build` and then `python3 -m http.server 8088 --bind 127.0.0.1 --directory dist`. Other static hosts can serve the same files directly.

## Credits

The site bundles [Space Grotesk](assets/fonts/SpaceGrotesk-OFL.txt) and [IBM Plex Mono](assets/fonts/IBMPlexMono-OFL.txt) under the SIL Open Font License, and Kazuhiko Arase’s [QR Code Generator](assets/QR-License.txt) under the MIT License.
