# Nocturne Motors — Car Marketplace Demo

A responsive frontend prototype for a pre-owned car marketplace, with a small Express server for serving the site and handling vehicle-registration lookups.

## Features

- Browse, buy, sell, and view details for sample vehicles.
- Explore finance, company information, customer reviews, FAQs, and policy pages.
- Use the admin and sales-operations dashboard demos.
- Submit vehicle-registration lookups through the backend.

This is a demo project. Vehicle listings and business information are sample content; dashboard intake data is stored in the browser and is not a production CRM.

## Run locally

Requires Node.js 20 or later.

```powershell
cd backend
npm install
Copy-Item .env.example .env
npm start
```

Open [http://localhost:3000](http://localhost:3000). The site is served from the `Website` directory.

The backend reads `PORT` and `CARINFO_API_KEY` from `backend/.env`. The API key is optional for local startup; vehicle lookup behavior depends on the external lookup service and its access requirements.

## Project structure

- `Website/` — marketplace pages and frontend scripts.
- `Dashbaord/` — admin and sales-operations dashboard demos.
- `backend/` — Express server and local environment example.
