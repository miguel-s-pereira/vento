# Vento

Vento is a mobile-first web application for discovering cultural events in São João da Madeira, Portugal.

It uses real event data from Lagenda and lets users explore a map, filter experiences and view event details.

Built as a learning and portfolio project using React, TypeScript and Tailwind CSS.

## Live demo

[Explore Vento](https://vento-ochre-three.vercel.app/)

## Screenshots

<p>
  <img src="docs/screenshots/map.png" alt="Map exploration" height="520" />
  <img src="docs/screenshots/filters.png" alt="Discovery filters" height="520" />
  <img src="docs/screenshots/details.png" alt="Event details" height="520" />
</p>

## Features

- Interactive map with event markers.
- Filters by interests, date and distance.
- Preview of the selected experience.
- Event details with dates, location and a link to the source.
- Separate listing for events without confirmed coordinates.
- Loading, error and empty states, including a retry action.
- Manual switching between light and dark map styles.
- Past event dates are excluded, including from multi-day events.

## Technologies

React · TypeScript · Tailwind CSS v4 · Vite · Leaflet · React Leaflet · Vercel

A Vercel function fetches the Lagenda data and converts it into the format used by the application.

## Running locally

Requirements: Node.js, npm and the Vercel CLI.

Install dependencies:

```bash
npm ci
```

Start the frontend and API together:

```bash
vercel dev --local
```

Open the local address shown in the terminal.

Check the code and create a production build:

```bash
npm run lint
npm run build
```

## Data and credits

Event data comes from [Lagenda (lagenda.pt)](https://lagenda.pt/), under
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

The data is selected and adapted for Vento.
See [Lagenda's open data documentation](https://lagenda.pt/dados-abertos.html).

Maps use Stadia Maps, OpenMapTiles and OpenStreetMap.
Stadia Maps domain authentication must be configured for production deployments.

Credits for the sample image are available in
[src/assets/images/CREDITS.md](src/assets/images/CREDITS.md).

Third-party software licenses are included in
[third-party-licenses.txt](public/third-party-licenses.txt).

## Current limitations

- Event coverage is currently limited to São João da Madeira.
- Distance calculations use manually selected demonstration points.
- Distances are approximate and calculated in a straight line.
- Events without confirmed coordinates remain available in a separate list;
  their distance cannot be verified.
- Dates and schedules depend on the source data. Check the linked event page
  for further information.
- Events scheduled for today remain visible throughout the day, regardless of their end time.
