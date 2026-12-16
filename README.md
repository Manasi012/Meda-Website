# Meda Constructions website (MERN)

React (Vite) frontend, Express API, MongoDB via Mongoose.

```
client/   React app: pages, components, styles.css (design tokens at the top)
server/   Express API and the Enquiry model
shared/   content.js: all site text, projects, blogs, testimonials
```

Site content is in `shared/content.js` and is bundled into the React app; edit it and
rebuild to update the site. MongoDB stores only the enquiries visitors submit.

## Run locally

```powershell
npm install
copy server\.env.example server\.env   # then set MONGO_URI
npm run dev                             # web on :5650, API on :5651
```

MongoDB is optional in development: without it, enquiries are saved to
`server/data/enquiries.jsonl`.

## API

| Method | Path | |
| --- | --- | --- |
| POST | `/api/enquiries` | contact / project / careers enquiry |
| GET | `/api/health` | status and database connection |

## Production

```powershell
npm run build   # builds client/dist
npm start       # Express serves the API and the built site on PORT
```

## Before launch

Items marked `PLACEHOLDER` in `shared/content.js` need real details: office address, phone
numbers, emails, social links, the projects other than Meda East Winds, and two testimonials.
Add the founder's photo in `client/src/components/Sections.jsx` (`Founder`). Images are Unsplash
stock photos and should be replaced with Meda's own photography.
