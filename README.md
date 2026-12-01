# Nurse Call System — Vercel Website Demo

A frontend-only demonstration of the Nurse Call System dashboard. It runs without ESP32 or other hardware.

## Features
- Dashboard with sample patient calls and status cards
- Simulate a patient call or medication request
- Acknowledge and complete requests
- Add/remove sample ward beds
- Event log and CSV export
- Demo data persisted in the current browser using localStorage

## Run locally
1. Install Node.js LTS.
2. Open this folder in VS Code.
3. Open a terminal in this folder and run:

   ```bash
   npm install
   npm run dev
   ```
4. Open the local URL printed by Vite (usually http://localhost:5173).

## Deploy to Vercel
1. Push this folder to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import that GitHub repository.
3. Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`.
4. Click **Deploy**.

No environment variables or backend are needed for this demo.

## Important limitations
This is not a production nurse-call service. All data is demo data stored only in the visitor's browser. It is not shared between devices or users, and it does not connect to ESP32 devices, send alerts, provide authentication, or store clinical/patient information on a server. Do not enter real patient information. A production system requires a secure backend, database, authentication/authorization, audit logging, and appropriate healthcare privacy and safety review.
