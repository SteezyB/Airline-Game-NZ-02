# Airline Sim — Super Simple Starter

This is the **easiest possible** web starter for your airline sim. No database, no backend.
Just upload to Vercel and you're online. Then we can plug in the real stuff later.

## 1) Put it online (Vercel)
1. Go to **https://vercel.com/new** (create account if needed)
2. Click **Import Project** → **Upload** (drag this folder or the ZIP)
3. Framework: **Next.js** (auto-detected). Just click **Deploy**.
4. Done — you'll get a URL like `https://airline-sim-starter-yourname.vercel.app`

## 2) Edit it locally (optional)
- Install Node 18+
- In the folder: `npm install` then `npm run dev`
- Open `http://localhost:3000`

## 3) What you have
- Clean UI: Fleet, Routes, Today's Ops (fake data in memory)
- Good enough to show friends and get feedback
- No DB yet → super simple

## 4) Next steps (when you're ready)
- Add a database (Supabase) and save real routes/fleet
- Create a worker to simulate flights every minute
- Add live traffic overlay (OpenSky) and weather-based delays (AVWX)

When you want to upgrade, ask me and I'll give you a plug-and-play template.
