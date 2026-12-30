# Punam Agrawal · Full-stack developer

I build APIs and web apps with React, Node.js and Java. I’m open to full-time roles and freelance projects.

[Visit my portfolio](https://portfolio-r7qx.onrender.com/) · [Mobile preview](docs/mobile.png) · [Run locally](#run-locally) · [LinkedIn](https://www.linkedin.com/in/punam-agrawal-257263258/) · [Email me](mailto:agrawalpoonam099@gmail.com)

![Desktop portfolio with an illustrated developer and a six-project index](docs/homepage.png)

## Selected work

**[Seatline](https://portfolio-r7qx.onrender.com/#seatline)** is an event booking app. I added cursor pagination and tested what happens when demand exceeds the number of seats. In a [local test](https://github.com/Punam2005/event-ticket-booking/blob/main/docs/CONCURRENCY.md) with 200 simultaneous requests for 50 seats, the API accepted 50 and declined 150.

[Try Seatline](https://event-ticket-booking-tau-five.vercel.app/) · [View the source](https://github.com/Punam2005/event-ticket-booking) · [Preview the event page](assets/seatline-events.png)

| More projects | My work | Try it in the portfolio |
| --- | --- | --- |
| [QuickURL](https://github.com/Punam2005/mern-url-shortner) | A link shortener with a dashboard for comparing clicks by country and device. | [Create a QR code](https://portfolio-r7qx.onrender.com/#quickurl) or [see the dashboard](assets/quickurl-dashboard.png). |
| [Interview AI](https://github.com/Punam2005/AI-resume-builder) | A practice mode with a React interface and an Express API that gives candidates feedback through Gemini. | [Choose a topic](https://portfolio-r7qx.onrender.com/#interview) and reveal a hint for a sample question. |
| **ManageIT** · Team project | Database tables for IT assets, tickets and activity logs, plus Angular integration with Spring Boot APIs. | [Assign and resolve a support ticket](https://portfolio-r7qx.onrender.com/#manageit) and follow its activity log. |
| [RoomSync](https://github.com/Punam2005/roomSync) | A shared household dashboard for splitting expenses and tracking chores and groceries. | [Choose bills](https://portfolio-r7qx.onrender.com/#roomsync) and see each roommate’s share change. |
| [KrishiSahyog](https://github.com/Punam2005/KrishiSahyog) | A crop monitoring prototype that brings field health, soil data and pest alerts together. | [Compare three sample fields](https://portfolio-r7qx.onrender.com/#krishisahyog) by health score and alert count. |

The embedded examples run in your browser without an account or API key. The QR generator keeps the URL on your device. The bill amounts and field readings come from the sample data in [RoomSync](https://github.com/Punam2005/roomSync/blob/main/src.jsx) and [KrishiSahyog](https://github.com/Punam2005/KrishiSahyog/blob/main/app.js).

## Run locally

Open `index.html` in a modern browser, or serve the site locally with Git and Python 3. No package installation or build step is needed.

```sh
git clone https://github.com/Punam2005/portfolio.git
cd portfolio
python3 -m http.server 8088 --bind 127.0.0.1
```

Visit [http://127.0.0.1:8088](http://127.0.0.1:8088). Open a case study directly with `#seatline`, `#quickurl`, `#interview`, `#manageit`, `#roomsync` or `#krishisahyog`.

## How it works

- [**HTML**](index.html) holds the case studies, services, contact links and inline SVG illustration. The project descriptions stay readable with JavaScript disabled.
- [**CSS**](styles.css) handles the responsive layout, local fonts and reduced-motion preferences.
- [**JavaScript**](app.js) connects the project tabs to the illustration and URL. With a tab focused, use the arrow keys to move between projects, or Home and End to jump to the first and last projects. Screenshots load when you open them.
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
